import { useState } from "react";
import { skipToken, useQuery } from "@tanstack/react-query";

import { useSession } from "~providers";
import {
  getMyAccess,
  MEMBERSHIPS_QUERY_KEYS,
  NO_SCHOOL_ACCESSES,
} from "~services";

export const useMembershipsQuery = () => {
  const { user } = useSession();

  // While the session is expired `user` is null but the page stays mounted under
  // the re-login modal; keep reading the last user's cached access meanwhile.
  const [lastUserId, setLastUserId] = useState(user?.id);
  if (user && user.id !== lastUserId) setLastUserId(user.id);
  const userId = user?.id ?? lastUserId;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: MEMBERSHIPS_QUERY_KEYS.mine(userId),
    queryFn: userId ? () => getMyAccess(userId) : skipToken,
    refetchOnWindowFocus: false,
  });

  return {
    schoolAccesses: data?.schoolAccesses ?? NO_SCHOOL_ACCESSES,
    isPlatformAdmin: data?.isPlatformAdmin ?? false,
    hasDeactivatedMembership: data?.hasDeactivatedMembership ?? false,
    hasData: data !== undefined,
    isLoading,
    isError,
    refetch,
  };
};
