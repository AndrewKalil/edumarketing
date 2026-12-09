import { useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { message } from "antd";

import { SAVE_QUEUE_STORAGE_KEY_PREFIX } from "~constants";
import { DRAFT_QUERY_KEYS, MEMBERSHIPS_QUERY_KEYS } from "~services";

import { DRAFT_COPY } from "../DraftProvider.constants";
import { executeQueueEntry } from "../DraftProvider.utils";
import { RejectionReason, SaveQueue } from "../SaveQueue";

// One queue per (user, school). Creating it has no side effects; the effect activates it.
export const useSaveQueue = (schoolId: string | null, userId: string | null): SaveQueue | null => {
  const queryClient = useQueryClient();

  const queue = useMemo(() => {
    if (!schoolId || !userId) return null;

    // The review screen lists the same draft, so it refreshes when the queue drains.
    const onSettledHandler = async () => {
      void queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.reviews });
      await queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.current(schoolId) });
    };

    const onRejectedHandler = (reason: RejectionReason) => {
      // Locked rejections are silently swallowed: with one editor per tenant, contention never happens.
      // record_change auto-acquires the lock internally, so a transient lock failure self-resolves on retry.
      if (reason === RejectionReason.Forbidden) {
        void queryClient.invalidateQueries({ queryKey: MEMBERSHIPS_QUERY_KEYS.all });
        void message.error(DRAFT_COPY.accessLost);
      }
      // A refused edit is dropped so the edits behind it still save; say so instead of failing silently.
      if (reason === RejectionReason.Invalid) void message.warning(DRAFT_COPY.editSkipped);
    };

    return new SaveQueue({
      storageKey: `${SAVE_QUEUE_STORAGE_KEY_PREFIX}.${userId}.${schoolId}`,
      execute: (entry) => executeQueueEntry(schoolId, entry),
      onSettled: onSettledHandler,
      onRejected: onRejectedHandler,
    });
  }, [schoolId, userId, queryClient]);

  useEffect(() => {
    if (!queue) return undefined;
    queue.activate();
    return () => queue.dispose();
  }, [queue]);

  return queue;
};
