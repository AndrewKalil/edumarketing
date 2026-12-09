import { deriveTheme, toAntdTheme } from "@edumarketing/domain";

export const ADMIN_FONT_FAMILY = "Open Sans, sans-serif";

// Used outside a school (sign in, school picker, platform screens): a neutral slate, never a school's brand.
export const PLATFORM_PRIMARY_NEUTRAL = "#334155";

export const PLATFORM_THEME_TOKENS = deriveTheme({ primary: PLATFORM_PRIMARY_NEUTRAL }).tokens;

export const PLATFORM_ANTD_TOKENS = toAntdTheme(PLATFORM_THEME_TOKENS).token;

// Shape of the cleaner admin look (ticket 88): 40px controls with 8px corners, 16px sheets, 8px buttons, 24px dialogs.
export const ADMIN_CONTROL_HEIGHT = 40;
export const ADMIN_CONTROL_HEIGHT_SMALL = 32;
export const ADMIN_RADIUS = 8;
export const ADMIN_RADIUS_SHEET = 16;
export const ADMIN_RADIUS_DIALOG = 24;
export const ADMIN_DIALOG_TITLE_SIZE = 22;
