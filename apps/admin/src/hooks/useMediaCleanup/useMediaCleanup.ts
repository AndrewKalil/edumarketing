import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  DASHBOARD_QUERY_KEYS,
  DOCUMENTS_QUERY_KEYS,
  MEDIA_QUERY_KEYS,
  finishMediaCleanup,
  getPendingMediaCleanup,
  removeStorageFiles,
} from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { usePermissions } from "../usePermissions";

// Removes the files of deleted or replaced documents from Storage, then deletes their media rows so the storage meter
// drops. Only school admins can; it is silent, and a failure leaves the queue for the next run.
export const useMediaCleanup = () => {
  const { school } = useCurrentSchool();
  const { can } = usePermissions();
  const queryClient = useQueryClient();
  const schoolId = school?.id ?? "";
  const canClean = can.publish();

  return useCallback(async () => {
    if (schoolId === "" || !canClean) return;
    try {
      const pending = await getPendingMediaCleanup(schoolId);
      if (pending.length === 0) return;
      const buckets = Array.from(new Set(pending.map((file) => file.bucket)));
      await Promise.all(
        buckets.map((bucket) =>
          removeStorageFiles({ bucket, paths: pending.filter((file) => file.bucket === bucket).map((file) => file.path) }),
        ),
      );
      await finishMediaCleanup({ schoolId, mediaIds: pending.map((file) => file.mediaId) });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: DASHBOARD_QUERY_KEYS.storage(schoolId) }),
        queryClient.invalidateQueries({ queryKey: DOCUMENTS_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: MEDIA_QUERY_KEYS.all }),
      ]);
    } catch {
      // Nothing is lost: the files stay queued and the next run tries again.
    }
  }, [schoolId, canClean, queryClient]);
};
