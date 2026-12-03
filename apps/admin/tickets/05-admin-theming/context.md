# Ticket 05 — Admin theming

## Parent
`tickets/50-school-colours`

## Why this ticket exists
The admin takes on the selected school's colours so staff recognise their own site. Today it shows Sunland's colours for every school, from a stylesheet.

## What you will have at the end
- `SchoolThemeProvider`: sets the CSS variables on `:root` from the selected school's brand and feeds antd through `ThemeProvider.brandTokens` (via `toAntdTheme`)
- A neutral theme outside a school (sign in, school picker, platform screens)
- `theme-defaults.scss` keeps only non-brand values and sidebar variables
- Light mode only

## Builds on
Admin 02, 03; domain 03, 18; backend 48.

## Key concepts
**Same source as the site.** `school_branding.theme_tokens` is read; empty tokens fall back to `resolveBrandTheme`.

**Published colours only.** Draft colour changes show in the Brand card preview (admin 70), not across the admin.

**Fixed semantic colours** (danger, warning) are not themed.

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §2, §16.5
- `sunland-design-pdfs/04_theming/*.pdf`
- `~/.claude/knowledge_center/frontend/12-providers.md`
