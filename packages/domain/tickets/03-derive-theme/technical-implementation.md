# Ticket 03 — Technical implementation

## Types (`deriveTheme.types.ts`)
```ts
export interface DeriveThemeInput { primary: string; accent?: string | null; overrides?: Record<string, string> }
export interface ThemeAdjustment { input: "primary" | "accent"; from: string; to: string; reason: string; isSevere: boolean }
export interface ThemeProblem { foreground: string; background: string; ratio: number; minimum: number }
export interface ThemeResult { tokens: ThemeTokens; adjustments: ThemeAdjustment[]; problems: ThemeProblem[] }
export type ThemeTokens = Record<`--color-${string}`, string>;   // typed key list in constants
```

## Constants (`deriveTheme.constants.ts`)
`TINT_1_LIGHTNESS = 0.945`, `TINT_1_BORDER_LIGHTNESS = 0.9`, `TINT_HOVER_LIGHTNESS = 0.978`, `TINT_2_LIGHTNESS = 0.967`, `SURFACE_SUBTLE_LIGHTNESS = 0.985`, `PRIMARY_HOVER_LIGHTNESS_DELTA = 0.07`, `PRIMARY_DEEP_LIGHTNESS_FACTOR = 0.72`, `SEVERE_ADJUSTMENT_LIGHTNESS = 0.15`, the neutral start lightness table (ink 0.235, ink-2 0.38, muted 0.5, input-border 0.7, line 0.91) with their minimum ratios, and `CONTRAST_PAIRS` (the table in §16.4 as data). Copy the exact numbers from `theme.js`; where the doc and the code differ, the **code** wins and the discrepancy is noted in this ticket.

## Algorithm outline (same order as the reference)
```ts
export const deriveTheme = (input: DeriveThemeInput): ThemeResult => {
  const primaryLch = hexToOklch(input.primary);
  const tints = deriveTints(primaryLch);                       // hue-only, computed first
  const primary = solvePrimary(primaryLch, tints);             // darken until 4.5:1 on white and both tints
  const neutrals = deriveNeutrals(primaryLch, tints);          // each darkened to its minimum
  const onPrimary = deriveOnPrimary(primary);
  const accent = deriveAccent(input.accent ?? null, primaryLch, primary, tints);   // four strengths
  const tokens = applyOverrides({ ...tints, ...primary, ...neutrals, ...onPrimary, ...accent }, input.overrides);
  return { tokens: sortTokens(tokens), adjustments: collectAdjustments(...), problems: validateTheme(tokens) };
};
```
Each `derive*` is a small pure function in `deriveTheme.utils.ts`. Chroma clamping to the sRGB gamut must be done by reducing chroma at fixed L/H (document the method and test it with out-of-gamut inputs).

## Outputs
```ts
export const toCssVariables = (tokens: ThemeTokens): string =>
  `:root{${Object.entries(tokens).map(([name, value]) => `${name}:${value}`).join(";")}}`;
```
Plus `-rgb` triplets (`--color-primary-deep-rgb: 14 42 27`) as in the reference.

`toAntdTheme(tokens)` returns `{ token: { colorPrimary, colorPrimaryHover, colorText, colorTextSecondary, colorBorder, colorBgLayout, colorLink… } }` for antd v6; used by `apps/admin/05-admin-theming`. Semantic colours (success/warning/danger) are fixed constants, not themed.

## Tests (`deriveTheme.test.ts`)
1. **Fixtures from §16.6** (all eight). Each: `problems` is `[]`, output deterministic (call twice, deep-equal), expected adjustments:
   - `#173F2A` + `#B8892B`: none; tint-1 within ΔE of `#E4F1E8`; with Sunland overrides the approved palette is returned and input border resolves to `#8E9490`
   - `#1F3A68` + `#C8102E`: none
   - `#6D1F2F` + `#C9A227`: accent darkened (3:1 on white)
   - `#4FA3E0`: primary darkened, `isSevere`
   - `#F2C200` + `#1A1A1A`: primary darkened, `isSevere`
   - `#111111`: accent is neutral grey (chroma ≈ 0, no random hue)
   - `#FFFFFF`: primary darkened to grey, `isSevere`
   - `#008080` + `#FF7F50`: both adjusted slightly
2. **Contrast property test:** generate 500 pseudo-random primaries/accents (seeded); every derived token pair meets its minimum (uses the independent `contrastRatio` function)
3. **Overrides:** a pinned value that fails (e.g. `--color-muted: #999999`) appears in `problems` with the ratio; `validateTheme` of the Sunland fixture is clean
4. **Conversions:** hex ↔ OKLCH round trip within tolerance; known reference colours (white, black, `#173F2A`)
5. **`toCssVariables`** ordering is stable; every `rgb` triplet equals the hex of its sibling
6. **Parity with the reference:** a script runs `theme.js` (Node, `vm`) on the eight fixtures and the test asserts the TS tokens equal the JS tokens exactly (guards the port; remove only when the reference is retired)

## Stylelint rule
```js
// stylelint.config.js
export default { rules: { "color-no-hex": true }, overrides: [
  { files: ["packages/domain/**/*.test.ts", "apps/**/semantic.scss"], rules: { "color-no-hex": null } } ] };
```
Semantic colours live in one file (`apps/*/src/styles/semantic.scss`) that is exempt.

## As built
Tests and the `color-no-hex` stylelint rule are deferred (testing is paused; stylelint is not installed). Parity with `theme.js` was checked once by a throwaway script on 509 inputs: identical tokens, no contrast problems. The contrast function is exported as `getContrastRatio`.
