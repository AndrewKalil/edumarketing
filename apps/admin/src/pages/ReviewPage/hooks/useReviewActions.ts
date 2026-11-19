import { useCallback, useMemo, useState } from "react";
import { DraftErrorCode, getDraftErrorCode, getRestorePreview } from "@edumarketing/domain";
import { message } from "antd";
import type { DraftChange } from "@edumarketing/domain";

import { useInvalidateDraftData } from "~hooks";
import { useEditLock } from "~providers";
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
import { formatPublishedMessage, toSummaryItems } from "../ReviewPage.utils";
import type { UseReviewActionsOptions } from "../ReviewPage.types";

const toErrorMessage = (error: unknown): string => (error instanceof Error ? error.message : REVIEW_COPY.actionFailed);

// Undo, Restore, the dry-run check and Publish. Undo and Restore take the editing lock first; the
// database is the gate for publishing, so a failed publish shows the same summary as the check.
export const useReviewActions = (options: UseReviewActionsOptions) => {
  const { review, pendingChanges, selectedIds, rowNames, onIncludeIds } = options;
  const { onContinueEditingHandler } = useEditLock();
  const invalidate = useInvalidateDraftData();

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

  // Undo and Restore need an active lock; it may have lapsed, so take it again (this explains itself if someone else holds it).
  const runWithLock = useCallback(
    async (action: () => Promise<void>) => {
      setIsWorking(true);
      try {
        if (await onContinueEditingHandler()) await action();
      } finally {
        setIsWorking(false);
      }
    },
    [onContinueEditingHandler],
  );

  const onUndoHandler = useCallback(
    (changeId: string) => {
      void runWithLock(async () => {
        try {
          await undoChange(changeId);
          message.success(REVIEW_COPY.undone);
        } catch (error) {
          const hasDependents = error instanceof Error && getDraftErrorCode(error) === DraftErrorCode.HasDependents;
          message.warning(hasDependents ? REVIEW_COPY.undoBlocked : toErrorMessage(error));
        }
        await invalidate();
      });
    },
    [runWithLock, invalidate],
  );

  const onRestoreOpenHandler = useCallback((change: DraftChange) => setRestoreTarget(change), []);
  const onRestoreCancelHandler = useCallback(() => setRestoreTarget(null), []);

  const onRestoreConfirmHandler = useCallback(() => {
    if (!restoreTarget) return;
    const target = restoreTarget;
    void runWithLock(async () => {
      try {
        await restoreToChange(target.id);
        message.success(REVIEW_COPY.restored);
      } catch (error) {
        message.error(toErrorMessage(error));
      }
      setRestoreTarget(null);
      await invalidate();
    });
  }, [restoreTarget, runWithLock, invalidate]);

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
  }, [draftId, selectedIds, invalidate, onIncludeIds, showPublishFailure]);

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
    onUndoHandler,
    onRestoreOpenHandler,
    onRestoreCancelHandler,
    onRestoreConfirmHandler,
    onValidateHandler,
    onPublishHandler,
    onGoToChangeHandler,
  };
};
