import { skipToken, useQuery } from "@tanstack/react-query";

import { ACTIVITY_QUERY_KEYS, getRecentActivity } from "~services";

import { RECENT_ACTIVITY_LIMIT } from "./RecentActivity.constants";

export const useRecentActivity = (schoolId: string | null) =>
  useQuery({
    queryKey: ACTIVITY_QUERY_KEYS.recent(schoolId ?? ""),
    queryFn: schoolId ? () => getRecentActivity({ schoolId, limit: RECENT_ACTIVITY_LIMIT }) : skipToken,
  });
