import { lazy, Suspense } from "react";
import { Spin } from "antd";
import { Route, Routes } from "react-router-dom";

import { AppRoute } from "~constants";

import { PublicOnlyRoute } from "../PublicOnlyRoute";
import { RequireAuth } from "../RequireAuth";

const DashboardPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.DashboardPage })),
);
const LoginPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.LoginPage })),
);
const ForgotPasswordPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ForgotPasswordPage })),
);
const AcceptInvitePage = lazy(() =>
  import("~pages").then((module) => ({ default: module.AcceptInvitePage })),
);
const ResetPasswordPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ResetPasswordPage })),
);
const NoAccessPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.NoAccessPage })),
);

export const AppRoutes = () => (
  <Suspense fallback={<Spin fullscreen />}>
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route path={AppRoute.ForgotPassword} element={<ForgotPasswordPage />} />
      </Route>
      <Route path={AppRoute.AcceptInvite} element={<AcceptInvitePage />} />
      <Route path={AppRoute.ResetPassword} element={<ResetPasswordPage />} />
      <Route element={<RequireAuth />}>
        <Route path={AppRoute.Dashboard} element={<DashboardPage />} />
        <Route path={AppRoute.NoAccess} element={<NoAccessPage />} />
      </Route>
    </Routes>
  </Suspense>
);
