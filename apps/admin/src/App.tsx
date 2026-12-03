import { QueryProvider } from "@kalortech/shared-components";
import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";

import { ReloginModal } from "~components";
import { ADMIN_FONT_FAMILY, PLATFORM_ANTD_TOKENS } from "~constants";
import { AuthProvider } from "~providers";
import { AppRoutes } from "~routes";

const THEME = { token: { ...PLATFORM_ANTD_TOKENS, fontFamily: ADMIN_FONT_FAMILY } };

export const App = () => (
  <BrowserRouter>
    <QueryProvider>
      <ConfigProvider theme={THEME}>
        <AuthProvider>
          <AppRoutes />
          <ReloginModal />
        </AuthProvider>
      </ConfigProvider>
    </QueryProvider>
  </BrowserRouter>
);
