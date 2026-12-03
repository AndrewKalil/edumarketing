import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { ACTIVITY_QUERY_KEYS, CONTENT_QUERY_KEYS, DASHBOARD_QUERY_KEYS, DRAFT_QUERY_KEYS, SCHOOLS_QUERY_KEYS } from "~services";

// After any draft action (undo, restore, publish, submit...): draft, lock, review, dashboard and activity data are all stale.
export const useInvalidateDraftData = () => {
  const queryClient = useQueryClient();

  return useCallback(
    async (): Promise<void> => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: CONTENT_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: DASHBOARD_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: ACTIVITY_QUERY_KEYS.all }),
        // A publish can change the brand the whole admin is painted in.
        queryClient.invalidateQueries({ queryKey: SCHOOLS_QUERY_KEYS.all }),
      ]);
    },
    [queryClient],
  );
};
