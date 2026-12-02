import { Outlet, ScrollRestoration } from "react-router-dom";

import { PageLayout } from "~components";
import { SchoolProvider } from "~providers";

// The root route: the school and its theme, then the frame around every page.
export const App = () => (
  <SchoolProvider>
    <PageLayout>
      <Outlet />
    </PageLayout>
    <ScrollRestoration />
  </SchoolProvider>
);
