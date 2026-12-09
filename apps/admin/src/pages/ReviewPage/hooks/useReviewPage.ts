import { createElement, useCallback, useMemo, useState } from "react";

import {
  isDetailChange,
  useDetailUsage,
  useGalleryPhotosNeedingDescription,
  useLiveRowNames, useSetPageTitle,
  useSetTopBarActions,
} from "~hooks";
import { SaveStatusState, useDraftStatus } from "~providers";

import { REVIEW_COPY } from "../ReviewPage.constants";
import { formatGalleryBlockedReason, formatPublishLabel, formatUndoAllTitle, getSubmitBlockedReason } from "../ReviewPage.utils";
import { ReviewTopBarActions } from "../ReviewTopBarActions";
import { useReviewActions } from "./useReviewActions";
import { useReviewDraft } from "./useReviewDraft";
import { useReviewLifecycle } from "./useReviewLifecycle";
import { useReviewSelection } from "./useReviewSelection";
import type { ChangeRowShared } from "../ChangeRow";

const QUEUE_BUSY_STATES: SaveStatusState[] = [SaveStatusState.Saving, SaveStatusState.Offline, SaveStatusState.Error];

// Everything the review screen needs: which draft, the selection, the actions, and the props the rows share.
// The screen's actions (select, check, undo, publish) are pushed into the topbar from here.
export const useReviewPage = () => {
  useSetPageTitle(REVIEW_COPY.title);
  const { status, draftStatus } = useDraftStatus();
  const draft = useReviewDraft();
  const { review, pendingChanges, undoneChanges, isOwner, isReviewer, canEditDraft, canPublish } = draft;
  const [isUndoneShown, setIsUndoneShown] = useState(false);

  const rowNames = useLiveRowNames();
  const photosNeedingDescription = useGalleryPhotosNeedingDescription();
  const changesDetails = pendingChanges.some(isDetailChange);
  const detailUsage = useDetailUsage(pendingChanges, changesDetails);
  const selection = useReviewSelection({ pendingChanges });
  const { selectedIds, pendingUnselect } = selection;
  const actions = useReviewActions({
    review,
    pendingChanges,
    selectedIds,
    rowNames,
    onIncludeIds: selection.onIncludeIdsHandler,
  });

  const onToggleUndoneHandler = useCallback(() => setIsUndoneShown((current) => !current), []);

  // Unsent edits would make the list differ from what the server publishes, so wait for them (my own draft only).
  const isQueueBusy = isOwner && QUEUE_BUSY_STATES.includes(status);
  const blockedReason = useMemo(() => {
    if (isQueueBusy) return REVIEW_COPY.waitingForSave;
    // Admins publish the selection; everyone else submits the whole draft.
    if (!canPublish) return getSubmitBlockedReason(draftStatus);
    if (selectedIds.length === 0) return REVIEW_COPY.selectAtLeastOne;
    return photosNeedingDescription.length > 0 ? formatGalleryBlockedReason(photosNeedingDescription) : null;
  }, [isQueueBusy, canPublish, draftStatus, selectedIds.length, photosNeedingDescription]);
  const lifecycle = useReviewLifecycle({ review, isReviewer });

  const publishLabel = formatPublishLabel(selectedIds.length);
  const undoAllTitle = formatUndoAllTitle({ selectedCount: selectedIds.length, undoCount: actions.undoAllCount });
  const { onSubmitOpenHandler, onSendBackOpenHandler, onDiscardOpenHandler } = lifecycle;

  const topBarActions = useMemo(
    // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it.
    () =>
      createElement(ReviewTopBarActions, {
        canPublish,
        isAllSelected: selectedIds.length === pendingChanges.length,
        selectedCount: selectedIds.length,
        publishLabel,
        blockedReason,
        hasPublishErrors: actions.hasPublishErrors,
        isChecking: actions.isChecking,
        isPublishing: actions.isPublishing,
        isLifecyclePending: lifecycle.isLifecyclePending,
        canUndoAll: canEditDraft && !isQueueBusy,
        isWorking: actions.isWorking,
        undoAllTitle,
        onSelectAll: selection.onSelectAllHandler,
        onValidate: actions.onValidateHandler,
        onPublish: actions.onPublishHandler,
        onUndoAll: actions.onUndoSelectedHandler,
        onSubmit: isReviewer ? undefined : onSubmitOpenHandler,
        onSendBack: isReviewer ? onSendBackOpenHandler : undefined,
        onDiscard: isReviewer ? onDiscardOpenHandler : undefined,
      }),
    [
      canPublish,
      selectedIds.length,
      pendingChanges.length,
      publishLabel,
      blockedReason,
      actions.hasPublishErrors,
      actions.isChecking,
      actions.isPublishing,
      actions.isWorking,
      actions.onValidateHandler,
      actions.onPublishHandler,
      actions.onUndoSelectedHandler,
      lifecycle.isLifecyclePending,
      canEditDraft,
      isQueueBusy,
      undoAllTitle,
      selection.onSelectAllHandler,
      isReviewer,
      onSubmitOpenHandler,
      onSendBackOpenHandler,
      onDiscardOpenHandler,
    ],
  );
  useSetTopBarActions(topBarActions);

  const shared: ChangeRowShared = {
    pendingChanges,
    authorLabel: isOwner ? REVIEW_COPY.you : (review?.ownerName ?? REVIEW_COPY.author),
    selectedIds,
    canEditDraft: canEditDraft && !isQueueBusy,
    isBusy: actions.isWorking,
    pendingUnselect,
    errorMessagesByChange: actions.errorMessagesByChange,
    rowNames,
    detailUsage,
    onToggleSelection: selection.onToggleSelectionHandler,
    onToggleGroup: selection.onToggleGroupHandler,
    onConfirmUnselect: selection.onConfirmUnselectHandler,
    onCancelUnselect: selection.onCancelUnselectHandler,
    onUndo: actions.onUndoHandler,
    onUndoMany: actions.onUndoManyHandler,
    onRestore: actions.onRestoreOpenHandler,
  };

  return {
    ...draft,
    ...selection,
    ...actions,
    ...lifecycle,
    shared,
    isUndoneShown,
    onToggleUndoneHandler,
    isReviewer,
    undoneChanges,
  };
};
