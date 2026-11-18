import { Spin } from "antd";
import { Navigate, Outlet, useSearchParams } from "react-router-dom";

import { AppRoute, NEXT_PARAM } from "~constants";
import { useSession } from "~providers";

export const PublicOnlyRoute = () => {
  const { session, isLoading } = useSession();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spin fullscreen />;

  const next = searchParams.get(NEXT_PARAM);
  // /no-access is a dead end for whoever just signed out of it; the next account must be routed afresh.
  const isSafeNext =
    next !== null &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    next !== AppRoute.NoAccess;
  const redirectPath = isSafeNext ? next : AppRoute.Root;

  return session ? <Navigate to={redirectPath} replace /> : <Outlet />;
};
