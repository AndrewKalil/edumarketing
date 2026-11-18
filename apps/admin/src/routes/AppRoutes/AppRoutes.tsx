import { lazy, Suspense } from "react";
import { Spin } from "antd";
import { Route, Routes } from "react-router-dom";

import { AppRoute } from "~constants";

const DashboardPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.DashboardPage })),
);

export const AppRoutes = () => (
  <Suspense fallback={<Spin fullscreen />}>
    <Routes>
      <Route path={AppRoute.Dashboard} element={<DashboardPage />} />
    </Routes>
  </Suspense>
);
