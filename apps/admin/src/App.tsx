import { QueryProvider } from "@kalortech/shared-components";
import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";

import { ADMIN_FONT_FAMILY } from "~constants";
import { AppRoutes } from "~routes";

const THEME = { token: { fontFamily: ADMIN_FONT_FAMILY } };

export const App = () => (
  <BrowserRouter>
    <QueryProvider>
      <ConfigProvider theme={THEME}>
        <AppRoutes />
      </ConfigProvider>
    </QueryProvider>
  </BrowserRouter>
);
