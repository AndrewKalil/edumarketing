import { useCallback, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { AppRoute } from "~constants";
import { useMembershipsQuery } from "~hooks";
import { useSession } from "~providers";

import { MembershipStatus } from "./MembershipStatus";

// Sits under RequireAuth: a signed-in user must also hold an active membership.
// No membership at all -> /no-access. Every membership turned off -> signed out with a message.
export const RequireMembership = () => {
  const navigate = useNavigate();
  const { onDeactivatedHandler } = useSession();
  const { schoolAccesses, hasDeactivatedMembership, hasData, isError, refetch } =
    useMembershipsQuery();

  const hasNoAccess =
    hasData && schoolAccesses.length === 0 && !hasDeactivatedMembership;

  useEffect(() => {
    if (hasDeactivatedMembership) void onDeactivatedHandler();
  }, [hasDeactivatedMembership, onDeactivatedHandler]);

  useEffect(() => {
    if (hasNoAccess) navigate(AppRoute.NoAccess, { replace: true });
  }, [hasNoAccess, navigate]);

  const onRetryHandler = useCallback(() => {
    void refetch();
  }, [refetch]);

  const isBlocked = !hasData || hasDeactivatedMembership || hasNoAccess;

  if (isBlocked) {
    return <MembershipStatus hasError={isError && !hasData} onRetry={onRetryHandler} />;
  }

  return <Outlet />;
};
