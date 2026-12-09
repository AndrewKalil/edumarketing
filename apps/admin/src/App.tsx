import { QueryProvider } from "@kalortech/shared-components";
import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";

import { ReloginModal } from "~components";
import {
  ADMIN_CONTROL_HEIGHT,
  ADMIN_CONTROL_HEIGHT_SMALL,
  ADMIN_FONT_FAMILY,
  ADMIN_RADIUS,
  ADMIN_DIALOG_TITLE_SIZE,
  ADMIN_RADIUS_DIALOG,
  ADMIN_RADIUS_SHEET,
  PLATFORM_ANTD_TOKENS,
} from "~constants";
import { AuthProvider } from "~providers";
import { AppRoutes } from "~routes";

const THEME = {
  token: {
    ...PLATFORM_ANTD_TOKENS,
    fontFamily: ADMIN_FONT_FAMILY,
    borderRadius: ADMIN_RADIUS,
    borderRadiusLG: ADMIN_RADIUS_SHEET,
    controlHeight: ADMIN_CONTROL_HEIGHT,
    controlHeightSM: ADMIN_CONTROL_HEIGHT_SMALL,
  },
  components: {
    Button: {
      borderRadius: ADMIN_RADIUS,
      borderRadiusSM: ADMIN_RADIUS,
      borderRadiusLG: ADMIN_RADIUS,
    },
    Modal: { borderRadiusLG: ADMIN_RADIUS_DIALOG, titleFontSize: ADMIN_DIALOG_TITLE_SIZE },
  },
};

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
