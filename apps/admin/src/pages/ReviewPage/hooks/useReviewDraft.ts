import { useMemo } from "react";
import { ChangeState, DraftStatus } from "@edumarketing/domain";
import { skipToken, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import { REVIEW_DRAFT_QUERY_PARAM } from "~constants";
import { usePermissions } from "~hooks";
import { DRAFT_REFETCH_INTERVAL_MS, useDraftStatus } from "~providers";
import { DRAFT_QUERY_KEYS, getDraftForReview } from "~services";

// Which draft the screen shows and what the viewer may do with it. An admin may open someone else's
// draft with ?draft=<id> (reviewer mode); everyone else always sees their own.
export const useReviewDraft = () => {
  const [searchParams] = useSearchParams();
  const { draftId: ownDraftId, draftStatus } = useDraftStatus();
  const { can } = usePermissions();

  const requestedDraftId = searchParams.get(REVIEW_DRAFT_QUERY_PARAM);
  const isReviewer = requestedDraftId !== null && requestedDraftId !== ownDraftId && can.publish();
  const targetDraftId = isReviewer ? requestedDraftId : ownDraftId;

  const { data: review, isLoading, isError } = useQuery({
    queryKey: DRAFT_QUERY_KEYS.review(targetDraftId ?? ""),
    queryFn: targetDraftId ? () => getDraftForReview(targetDraftId) : skipToken,
    refetchInterval: DRAFT_REFETCH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });

  const changes = review?.changes;
  const pendingChanges = useMemo(
    () => (changes ?? []).filter((change) => change.state === `${ChangeState.Pending}`),
    [changes],
  );
  const undoneChanges = useMemo(
    () => (changes ?? []).filter((change) => change.state === `${ChangeState.Undone}`),
    [changes],
  );

  return {
    review: review ?? null,
    isLoading: targetDraftId !== null && isLoading,
    isError,
    pendingChanges,
    undoneChanges,
    isReviewer,
    isOwner: !isReviewer,
    isNotWaiting: isReviewer && review !== undefined && review.status !== DraftStatus.Submitted,
    // Undo and Restore are the owner's tools, and only while the draft is open for editing.
    canEditDraft: !isReviewer && draftStatus === DraftStatus.Open,
    canPublish: can.publish(),
  };
};
