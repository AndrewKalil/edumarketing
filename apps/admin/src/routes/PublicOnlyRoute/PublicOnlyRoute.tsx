import { Spin } from "antd";
import { Navigate, Outlet, useSearchParams } from "react-router-dom";

import { AppRoute, NEXT_PARAM } from "~constants";
import { useSession } from "~providers";

export const PublicOnlyRoute = () => {
  const { session, isLoading } = useSession();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spin fullscreen />;

  const next = searchParams.get(NEXT_PARAM);
  const isSafeNext = next !== null && next.startsWith("/") && !next.startsWith("//");
  const redirectPath = isSafeNext ? next : AppRoute.Dashboard;

  return session ? <Navigate to={redirectPath} replace /> : <Outlet />;
};
