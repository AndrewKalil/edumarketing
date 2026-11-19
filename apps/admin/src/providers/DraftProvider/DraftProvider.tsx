import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { DraftStatus } from "@edumarketing/domain";
import { useTenant } from "@kalortech/shared-components";
import { skipToken, useQuery } from "@tanstack/react-query";

import { DRAFT_QUERY_KEYS, getCurrentDraft } from "~services";

import { useSession } from "../AuthProvider";
import {
  DRAFT_REFETCH_INTERVAL_MS,
  DraftContext,
} from "./DraftProvider.constants";
import {
  getEmptySnapshot,
  subscribeNothing,
  toSyntheticChanges,
} from "./DraftProvider.utils";
import { useSaveQueue } from "./hooks/useSaveQueue";
import type { DraftEnqueueOptions, DraftProviderProps } from "./DraftProvider.types";
import type { SaveQueue } from "./SaveQueue";

// Holds my open draft (server read), the save queue, and the overlay input. The queue's
// still-unsent edits are layered on top of the server's changes so screens update instantly.
export const DraftProvider = (props: DraftProviderProps) => {
  const { children } = props;
  const { tenant } = useTenant();
  const { user } = useSession();
  const schoolId = tenant?.id ?? null;
  const userId = user?.id ?? null;

  const queue = useSaveQueue(schoolId, userId);
  const snapshot = useSyncExternalStore(
    queue?.subscribe ?? subscribeNothing,
    queue?.getSnapshot ?? getEmptySnapshot,
  );

  const { data: currentDraft } = useQuery({
    queryKey: DRAFT_QUERY_KEYS.current(schoolId ?? ""),
    queryFn: schoolId && userId ? () => getCurrentDraft({ schoolId, userId }) : skipToken,
    refetchInterval: DRAFT_REFETCH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });

  // After a reload, edits saved offline replay once we know which draft is open.
  const restoredQueueRef = useRef<SaveQueue | null>(null);
  useEffect(() => {
    if (!queue || !currentDraft || restoredQueueRef.current === queue) return;
    restoredQueueRef.current = queue;
    queue.restore(currentDraft.status === DraftStatus.Open ? currentDraft.draftId : null);
  }, [queue, currentDraft]);

  const draftId = currentDraft?.draftId ?? null;
  const draftStatus = currentDraft?.status ?? null;
  const reviewNote = currentDraft?.reviewNote ?? null;
  const submitNote = currentDraft?.submitNote ?? null;
  const updatedAt = currentDraft?.updatedAt ?? null;
  // Only an open draft takes new edits; any other state is read-only, so queued entries never target it.
  const openDraftId = draftStatus === DraftStatus.Open ? draftId : null;
  const serverChanges = currentDraft?.changes;
  const { overlayEntries, status, notice } = snapshot;

  const overlayChanges = useMemo(() => {
    const confirmed = serverChanges ?? [];
    if (!schoolId || !userId || overlayEntries.length === 0) return confirmed;
    const baseSeq = confirmed.reduce((highest, change) => Math.max(highest, change.seq), 0);
    return [...confirmed, ...toSyntheticChanges({ entries: overlayEntries, schoolId, userId, baseSeq })];
  }, [serverChanges, overlayEntries, schoolId, userId]);

  const enqueue = useCallback(
    (options: DraftEnqueueOptions) => {
      queue?.enqueue({ ...options, draftId: openDraftId });
    },
    [queue, openDraftId],
  );

  const onRetryHandler = useCallback(() => queue?.retry(), [queue]);
  const onDismissNoticeHandler = useCallback(() => queue?.dismissNotice(), [queue]);

  const value = useMemo(
    () => ({
      status,
      draftId,
      draftStatus,
      reviewNote,
      submitNote,
      updatedAt,
      pendingCount: overlayChanges.length,
      onRetryHandler,
      notice,
      onDismissNoticeHandler,
      overlayChanges,
      enqueue,
    }),
    [
      status,
      draftId,
      draftStatus,
      reviewNote,
      submitNote,
      updatedAt,
      overlayChanges,
      onRetryHandler,
      notice,
      onDismissNoticeHandler,
      enqueue,
    ],
  );

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>;
};
