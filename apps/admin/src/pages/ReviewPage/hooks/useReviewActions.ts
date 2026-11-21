import { useCallback, useMemo, useState } from "react";
import { DraftErrorCode, getDraftErrorCode, getRestorePreview } from "@edumarketing/domain";
import { message } from "antd";
import type { DraftChange } from "@edumarketing/domain";

import { useInvalidateDraftData, useMediaCleanup } from "~hooks";
import {
  DraftRpcError,
  parseMissingDependencyIds,
  publishChanges,
  restoreToChange,
  undoChange,
  validatePublish,
} from "~services";
import type { PublishError } from "~services";

import { REVIEW_COPY, REVIEW_ROW_ID_PREFIX } from "../ReviewPage.constants";
import { formatPublishedMessage, getTransitiveDependents, toSummaryItems } from "../ReviewPage.utils";
import type { UseReviewActionsOptions } from "../ReviewPage.types";

const toErrorMessage = (error: unknown): string => (error instanceof Error ? error.message : REVIEW_COPY.actionFailed);

// Undo, Restore, the dry-run check and Publish. Undo and Restore take the editing lock first; the
// database is the gate for publishing, so a failed publish shows the same summary as the check.
export const useReviewActions = (options: UseReviewActionsOptions) => {
  const { review, pendingChanges, selectedIds, rowNames, onIncludeIds } = options;
  const invalidate = useInvalidateDraftData();
  const runMediaCleanup = useMediaCleanup();

  const [summaryErrors, setSummaryErrors] = useState<PublishError[]>([]);
  const [restoreTarget, setRestoreTarget] = useState<DraftChange | null>(null);
  const [isWorking, setIsWorking] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const draftId = review?.draftId ?? null;
  const allChanges = review?.changes;

  const summaryItems = useMemo(
    () => toSummaryItems({ errors: summaryErrors, changes: allChanges ?? [], rowNames }),
    [summaryErrors, allChanges, rowNames],
  );

  const errorMessagesByChange = useMemo(() => {
    const byChange: Record<string, string[]> = {};
    summaryItems.forEach((item) => {
      if (item.changeId) byChange[item.changeId] = [...(byChange[item.changeId] ?? []), item.message];
    });
    return byChange;
  }, [summaryItems]);

  const restorePreview = useMemo(
    () => (restoreTarget ? getRestorePreview(pendingChanges, restoreTarget.seq) : []),
    [restoreTarget, pendingChanges],
  );

  const onUndoHandler = useCallback(
    (changeId: string) => {
      setIsWorking(true);
      void (async () => {
        try {
          await undoChange(changeId);
          message.success(REVIEW_COPY.undone);
        } catch (error) {
          const hasDependents = error instanceof Error && getDraftErrorCode(error) === DraftErrorCode.HasDependents;
          message.warning(hasDependents ? REVIEW_COPY.undoBlocked : toErrorMessage(error));
        }
        await invalidate();
        setIsWorking(false);
      })();
    },
    [invalidate],
  );

  // Everything Undo all removes: the selection plus whatever builds on it, newest first so no change is undone before its dependents.
  const undoAllIds = useMemo(() => {
    const byId = new Map<string, DraftChange>();
    selectedIds.forEach((id) => {
      const change = pendingChanges.find((candidate) => candidate.id === id);
      if (!change) return;
      byId.set(id, change);
      getTransitiveDependents(id, pendingChanges).forEach((dependent) => byId.set(dependent.id, dependent));
    });
    return [...byId.values()].sort((first, second) => second.seq - first.seq).map((change) => change.id);
  }, [selectedIds, pendingChanges]);

  const onUndoSelectedHandler = useCallback(() => {
    const ids = undoAllIds;
    setIsWorking(true);
    void (async () => {
      try {
        // One at a time: each undo is checked by the database against what is left.
        for (const changeId of ids) {
           
          await undoChange(changeId);
        }
        message.success(REVIEW_COPY.undoneAll);
      } catch (error) {
        message.error(toErrorMessage(error));
      }
      await invalidate();
      setIsWorking(false);
    })();
  }, [undoAllIds, invalidate]);

  const onRestoreOpenHandler = useCallback((change: DraftChange) => setRestoreTarget(change), []);
  const onRestoreCancelHandler = useCallback(() => setRestoreTarget(null), []);

  const onRestoreConfirmHandler = useCallback(() => {
    if (!restoreTarget) return;
    const target = restoreTarget;
    setIsWorking(true);
    void (async () => {
      try {
        await restoreToChange(target.id);
        message.success(REVIEW_COPY.restored);
      } catch (error) {
        message.error(toErrorMessage(error));
      }
      setRestoreTarget(null);
      await invalidate();
      setIsWorking(false);
    })();
  }, [restoreTarget, invalidate]);

  const onValidateHandler = useCallback(async () => {
    if (!draftId) return;
    setIsChecking(true);
    try {
      const result = await validatePublish({ draftId, changeIds: selectedIds });
      setSummaryErrors(result.errors);
      if (result.isOk) message.success(REVIEW_COPY.checksOut);
    } catch (error) {
      message.error(toErrorMessage(error));
    } finally {
      setIsChecking(false);
    }
  }, [draftId, selectedIds]);

  // The publish failed: run the dry run to get every reason in structured form, or fall back to the message.
  const showPublishFailure = useCallback(
    async (error: unknown, changeIds: string[]) => {
      if (!draftId) return;
      const generalError: PublishError = {
        changeId: null,
        tableName: null,
        rowId: null,
        field: null,
        code: "",
        message: error instanceof Error ? error.message : REVIEW_COPY.publishFailed,
      };
      try {
        const result = await validatePublish({ draftId, changeIds });
        setSummaryErrors(result.errors.length > 0 ? result.errors : [generalError]);
      } catch {
        setSummaryErrors([generalError]);
      }
    },
    [draftId],
  );

  const onPublishHandler = useCallback(async () => {
    if (!draftId) return;
    setIsPublishing(true);

    const attempt = async (changeIds: string[], canRetry: boolean): Promise<void> => {
      try {
        const result = await publishChanges({ draftId, changeIds });
        setSummaryErrors([]);
        message.success(formatPublishedMessage({ conflictedCount: result.merge.conflictedDrafts.length }));
        await invalidate();
        // Files of deleted or replaced documents leave Storage once the publish went through.
        void runMediaCleanup();
      } catch (error) {
        const isMissing =
          error instanceof DraftRpcError && getDraftErrorCode(error) === DraftErrorCode.DependencyMissing;
        if (isMissing && canRetry) {
          // Stale client: the server knows a dependency the list did not. Add it and try once more.
          const missingIds = parseMissingDependencyIds(error.details);
          onIncludeIds(missingIds);
          await attempt([...changeIds, ...missingIds], false);
          return;
        }
        await showPublishFailure(error, changeIds);
      }
    };

    try {
      await attempt(selectedIds, true);
    } finally {
      setIsPublishing(false);
    }
  }, [draftId, selectedIds, invalidate, runMediaCleanup, onIncludeIds, showPublishFailure]);

  const onGoToChangeHandler = useCallback((changeId: string) => {
    const row = document.getElementById(`${REVIEW_ROW_ID_PREFIX}${changeId}`);
    row?.scrollIntoView({ block: "center" });
    row?.focus();
  }, []);

  return {
    summaryItems,
    errorMessagesByChange,
    restoreTarget,
    restorePreview,
    isWorking,
    isChecking,
    isPublishing,
    // Publishing waits for a passing check once a check or publish has failed.
    hasPublishErrors: summaryErrors.length > 0,
    undoAllCount: undoAllIds.length,
    onUndoHandler,
    onUndoSelectedHandler,
    onRestoreOpenHandler,
    onRestoreCancelHandler,
    onRestoreConfirmHandler,
    onValidateHandler,
    onPublishHandler,
    onGoToChangeHandler,
  };
};
