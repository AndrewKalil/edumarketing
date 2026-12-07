import { skipToken, useQuery } from "@tanstack/react-query";

import { getUnreadMessageCount, MESSAGES_QUERY_KEYS } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { usePermissions } from "../usePermissions";
import { UNREAD_COUNT_REFRESH_MS } from "./useUnreadMessageCount.constants";

// Head-only count, refreshed every minute and on focus. Undefined for people who cannot see Messages.
export const useUnreadMessageCount = (): number | undefined => {
  const { school } = useCurrentSchool();
  const { can } = usePermissions();
  const schoolId = school?.id;
  const canSee = can.seeMessages();
  const { data } = useQuery({
    queryKey: MESSAGES_QUERY_KEYS.unreadCount(schoolId),
    queryFn: schoolId && canSee ? () => getUnreadMessageCount(schoolId) : skipToken,
    refetchInterval: UNREAD_COUNT_REFRESH_MS,
    refetchOnWindowFocus: true,
  });
  return data;
};
