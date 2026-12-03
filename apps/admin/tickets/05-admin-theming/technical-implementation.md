# Technical implementation

## Services (`src/services/schools`)
- Add `theme_overrides` to the branding columns.
- `executeQuery` camelizes deeply, which would rename the `--color-*` keys inside `theme_tokens` and `theme_overrides`. Read both jsonb columns so their keys stay as stored. Type them `Record<string, string>`.
- `toTenantConfig` passes the branding inputs and raw tokens under their own key; it stops putting CSS tokens into `brandTokens`.

## Provider
`src/providers/SchoolThemeProvider/{SchoolThemeProvider.tsx,.types.ts,.utils.ts,.constants.ts,index.ts}`

- `resolveThemeTokens`: stored tokens (only valid token names and values), else `resolveBrandTheme`, else the neutral theme.
- `applyCssVariables(element, tokens)` sets properties and removes ones left from the previous school; restores the neutral theme on unmount.
- antd: `ThemeProvider defaultMode="light" brandTokens={toAntdTheme(tokens).token}`, keeping the `ADMIN_FONT_FAMILY` token from `App.tsx`. No dark toggle.
- Mounted inside `SchoolTenantProvider` in `routes/SchoolRoute`.

## Neutral theme
`src/constants/theme.ts`: `PLATFORM_PRIMARY_NEUTRAL` (slate) and the theme derived from it.

## Styles
`theme-defaults.scss`: brand values become the neutral theme's values, so nothing flashes Sunland green before a school loads. Keep topbar height, semantic colours and sidebar variables. Any `--color-*` used in the admin and missing from `deriveTheme` stays here.

## As built
- The provider reads the school query directly; `toTenantConfig` no longer carries brand tokens at all.
- Token resolution and `applyCssVariables` live in `src/utils/theme`, shared with the Brand colours preview.
