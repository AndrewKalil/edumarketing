import type { AntdThemeConfig, ThemeTokens } from "./deriveTheme.types";

// Semantic colours (success, warning, danger) are fixed and stay with antd's defaults.
export const toAntdTheme = (tokens: ThemeTokens): AntdThemeConfig => ({
  token: {
    colorPrimary: tokens["--color-primary"],
    colorPrimaryHover: tokens["--color-primary-hover"],
    colorLink: tokens["--color-primary"],
    colorText: tokens["--color-ink"],
    colorTextSecondary: tokens["--color-muted"],
    colorBorder: tokens["--color-input-border"],
    colorBorderSecondary: tokens["--color-line"],
    colorBgLayout: tokens["--color-tint-2"],
  },
});
