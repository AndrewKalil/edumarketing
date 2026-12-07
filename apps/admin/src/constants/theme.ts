import { deriveTheme, toAntdTheme } from "@edumarketing/domain";

export const ADMIN_FONT_FAMILY = "Open Sans, sans-serif";

// Used outside a school (sign in, school picker, platform screens): a neutral slate, never a school's brand.
export const PLATFORM_PRIMARY_NEUTRAL = "#334155";

export const PLATFORM_THEME_TOKENS = deriveTheme({ primary: PLATFORM_PRIMARY_NEUTRAL }).tokens;

export const PLATFORM_ANTD_TOKENS = toAntdTheme(PLATFORM_THEME_TOKENS).token;
