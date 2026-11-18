import { Spin } from "antd";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { AppRoute, NEXT_PARAM } from "~constants";
import { useSession } from "~providers";

export const RequireAuth = () => {
  const { session, isLoading, isSessionExpired } = useSession();
  const { pathname, search } = useLocation();

  if (isLoading) return <Spin fullscreen />;

  // While the session is expired the page stays mounted under the re-login modal.
  const isAllowed = session !== null || isSessionExpired;
  const loginPath = `${AppRoute.Login}?${NEXT_PARAM}=${encodeURIComponent(`${pathname}${search}`)}`;

  return isAllowed ? <Outlet /> : <Navigate to={loginPath} replace />;
};
