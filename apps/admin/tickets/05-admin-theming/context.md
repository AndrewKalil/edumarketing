# Ticket 05 — Admin theming

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
The admin takes on the selected school's colours so staff recognise their own site, while platform screens use a neutral theme so it is always clear when you are outside a school.

## What you will have at the end
- `SchoolThemeProvider`: sets the CSS variables from the school's stored `theme_tokens` on `:root` and feeds antd `ConfigProvider` through `ThemeProvider.brandTokens` (via `toAntdTheme`)
- A neutral platform theme for `/platform/*`
- Open Sans, spacing, radius tokens per design system §2.3–2.4
- Light mode only (no dark toggle)
- Preview of an unsaved theme on a container (used by the Brand settings ticket)

## What this builds on
Tickets 02, 03; `packages/domain/03-derive-theme`.

## Key concepts
**Stored tokens, same source as the public site.** `school_branding.theme_tokens` is read; empty tokens fall back to `deriveTheme` with a console warning.

**Fixed semantic colours** (success/warning/danger/info) are not themed (design §2.2) and live in `semantic.scss`.

**antd mapping.** `colorPrimary`, `colorPrimaryHover`, `colorLink`, `colorText`, `colorTextSecondary`, `colorBorder`, `colorBgLayout` come from tokens; component-level tokens only where antd's algorithm would otherwise ignore the school's neutrals. Focus ring = 3px accent outline, 2px offset (design §8).

## Affected files
`src/providers/SchoolThemeProvider/*`, `src/styles/{globals.scss,semantic.scss}`, `src/constants/platformTheme.ts` (the neutral theme is a derived theme from a fixed neutral primary, not hand-picked hex)

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §2, §16.5, §16.8
- `~/.claude/knowledge_center/frontend/12-providers.md` (ThemeProvider), `shared-packages/02-shared-components.md` (brandTokens)
- `sunland-design-pdfs/04_theming/*.pdf`, `03_admin/20_settings-brand-colours.pdf`
