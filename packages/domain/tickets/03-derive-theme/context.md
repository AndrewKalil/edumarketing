# Ticket 03 — deriveTheme

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
Every colour on the public site and in the admin comes from the school's one required colour (primary) and one optional colour (accent). `deriveTheme` produces the full token set in OKLCH and guarantees WCAG contrast; the admin runs it when a school saves its brand, stores the result in `school_branding.theme_tokens`, and both apps read the stored tokens. This ticket ports the reference implementation to TypeScript.

## What you will have at the end
- `deriveTheme(primary, accent?, overrides?)` returning `{ tokens, adjustments, problems }`
- `validateTheme(tokens)` listing failing contrast pairs
- `toCssVariables(tokens)` for the `<style id="school-theme">` block and the admin `:root`
- `toAntdTheme(tokens)` mapping tokens to antd v6 `ConfigProvider` theme tokens (used by the admin)
- The eight fixtures from design system §16.6 as tests, plus golden snapshots

## What this builds on
Ticket 00.

## Key concepts
**Port, don't redesign.** `sunland-website-project/design-reference/assets/theme.js` (190 lines) is the reference; behaviour must match. Keep the same token names (`--color-primary`, `--color-tint-1`, …) so the reference CSS and PDFs stay comparable.

**OKLCH maths.** sRGB ↔ OKLCH conversion and a WCAG contrast function live in `theme.utils.ts` with their own tests; do not add a colour library unless the owner agrees (the reference is dependency-free).

**Solving for contrast.** Primary is darkened (lowering L, keeping hue and chroma) until it reaches 4.5:1 against white and both tints; neutrals likewise to 7:1 / 4.5:1 / 3:1. Accent has four strengths with separate minimums (§16.3).

**Adjustments are information.** If the input primary had to move, `adjustments` explains which and why; `severe: true` when lightness moved by more than 0.15. The admin shows it (settings ticket).

**Problems block saving.** `validateTheme` checks all pairs in §16.4. Derived themes always pass; overrides (platform admin) may not.

**No brand colours in code.** A stylelint `color-no-hex` rule with an allow-list (semantic colours, this package's fixtures) enforces it repo-wide (add the rule in this ticket).

## Affected files
`packages/domain/src/theme/{deriveTheme.ts,deriveTheme.types.ts,deriveTheme.constants.ts,deriveTheme.utils.ts,toCssVariables.ts,toAntdTheme.ts,deriveTheme.test.ts,index.ts}`, repo `stylelint.config.js`

## References
- `sunland-website-project/design-reference/assets/theme.js`, `theme-default.css`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §16.1–16.8 (all of it)
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §2 (token names and Sunland's approved values)
- `sunland-design-pdfs/04_theming/` (three other schools' derived looks to compare against)
- `sunland-design-pdfs/03_admin/20_settings-brand-colours.pdf`
