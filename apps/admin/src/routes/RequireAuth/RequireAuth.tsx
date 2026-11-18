import { Spin } from "antd";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { AppRoute, LoginReason, NEXT_PARAM, REASON_PARAM } from "~constants";
import { useSession } from "~providers";
import { isAuthLinkExpired } from "~utils";

export const RequireAuth = () => {
  const { session, isLoading, isSessionExpired } = useSession();
  const { pathname, search, hash } = useLocation();

  if (isLoading) return <Spin fullscreen />;

  // While the session is expired the page stays mounted under the re-login modal.
  const isAllowed = session !== null || isSessionExpired;
  const expiredParam = isAuthLinkExpired(hash)
    ? `&${REASON_PARAM}=${LoginReason.Expired}`
    : "";
  const loginPath = `${AppRoute.Login}?${NEXT_PARAM}=${encodeURIComponent(`${pathname}${search}`)}${expiredParam}`;

  return isAllowed ? <Outlet /> : <Navigate to={loginPath} replace />;
};
