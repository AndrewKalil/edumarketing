# Ticket 05 — Technical implementation

```tsx
export const SchoolThemeProvider = (props: SchoolThemeProviderProps) => {
  const { children } = props;
  const { tenant } = useTenant();
  const tokens = useMemo(() => resolveThemeTokens(tenant), [tenant]);     // stored → fallback derive → platform neutral
  const brandTokens = useMemo(() => toAntdTheme(tokens).token, [tokens]);
  useEffect(() => { applyCssVariables(document.documentElement, tokens); }, [tokens]);
  return <ThemeProvider defaultMode="light" brandTokens={brandTokens}>{children}</ThemeProvider>;
};
```
`applyCssVariables` sets properties on `document.documentElement` and removes stale ones when switching school. The dark toggle from `ThemeProvider` is not rendered (hide `useTheme` UI).

**Platform theme.** `PLATFORM_THEME = deriveTheme({ primary: PLATFORM_PRIMARY_NEUTRAL })` computed once, where `PLATFORM_PRIMARY_NEUTRAL` is a constant slate; a lint exemption is not needed if the constant lives in a `.constants.ts` file allowed by the stylelint rule (stylelint covers SCSS, not TS).

**Unsaved preview.** `<ThemePreviewScope tokens={…}>` applies variables to a wrapping `div` only (variables on an element override `:root` for descendants), used by Brand settings; the page around it keeps the saved theme.

## Tests
- Applies stored tokens to `:root`; switching school replaces them and removes leftovers
- Missing tokens → derived fallback + warning
- `/platform/*` uses the neutral theme
- `toAntdTheme` mapping contains the expected antd keys
- No hex literals in `src` outside the permitted files (stylelint)
- axe contrast check under the three theme fixtures (navy+red, maroon+gold, light blue)
