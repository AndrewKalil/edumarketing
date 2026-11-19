import { useCallback, useMemo, useState } from "react";

import { useLiveRowNames, useSetPageTitle } from "~hooks";
import { SaveStatusState, useDraftStatus } from "~providers";

import { REVIEW_COPY } from "../ReviewPage.constants";
import { formatPublishLabel, formatSelectionSummary, getSubmitBlockedReason } from "../ReviewPage.utils";
import { useReviewActions } from "./useReviewActions";
import { useReviewDraft } from "./useReviewDraft";
import { useReviewLifecycle } from "./useReviewLifecycle";
import { useReviewSelection } from "./useReviewSelection";
import type { ChangeRowShared } from "../ChangeRow";

const QUEUE_BUSY_STATES: SaveStatusState[] = [SaveStatusState.Saving, SaveStatusState.Offline, SaveStatusState.Error];

// Everything the review screen needs: which draft, the selection, the actions, and the props the rows share.
export const useReviewPage = () => {
  useSetPageTitle(REVIEW_COPY.title);
  const { status, draftStatus } = useDraftStatus();
  const draft = useReviewDraft();
  const { review, pendingChanges, undoneChanges, isOwner, isReviewer, canEditDraft, canPublish } = draft;
  const [isUndoneShown, setIsUndoneShown] = useState(false);

  const rowNames = useLiveRowNames();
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
    return selectedIds.length === 0 ? REVIEW_COPY.selectAtLeastOne : null;
  }, [isQueueBusy, canPublish, draftStatus, selectedIds.length]);
  const lifecycle = useReviewLifecycle({ review, isReviewer });

  const shared: ChangeRowShared = {
    pendingChanges,
    authorLabel: isOwner ? REVIEW_COPY.you : (review?.ownerName ?? REVIEW_COPY.author),
    selectedIds,
    canEditDraft: canEditDraft && !isQueueBusy,
    isBusy: actions.isWorking,
    pendingUnselect,
    errorMessagesByChange: actions.errorMessagesByChange,
    rowNames,
    onToggleSelection: selection.onToggleSelectionHandler,
    onConfirmUnselect: selection.onConfirmUnselectHandler,
    onCancelUnselect: selection.onCancelUnselectHandler,
    onUndo: actions.onUndoHandler,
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
    blockedReason,
    isReviewer,
    undoneChanges,
    selectionSummary: formatSelectionSummary({ selectedCount: selectedIds.length, totalCount: pendingChanges.length }),
    publishLabel: formatPublishLabel(selectedIds.length),
  };
};
