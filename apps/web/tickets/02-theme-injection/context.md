# Ticket 02 — Theme injection

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
Every colour on the public site comes from the school's stored `theme_tokens`. There must be no flash of the wrong colours, and the stylesheet must contain no brand hex values.

## What you will have at the end
- A `<style id="school-theme">:root{…}</style>` block in the `<head>` of every pre-rendered page, before the main stylesheet
- `<meta name="theme-color">` and the favicon from the crest
- Runtime fallback: the same variables set by `SchoolProvider` when the page is client-rendered
- `globals.scss` using only `var(--color-…)`; the semantic colours in one exempt file
- A theme gallery test page for dev (renders all tokens)

## What this builds on
Tickets 00, 01; `packages/domain/03-derive-theme` (token names, `toCssVariables`).

## Key concepts
**Stored, not re-derived.** `school_branding.theme_tokens` is generated when the brand is saved, so the site only prints it. If tokens are empty (a brand never saved), fall back to `deriveTheme(brandPrimary, brandAccent)` at build time and log a warning.

**Order in `<head>`:** the theme `<style>` must come before the stylesheet link to avoid a flash; with SSG this is a `<Head>` entry with highest priority.

**Fixed colours** (semantic success/warning/danger, white) live in `src/styles/semantic.scss`, the only file exempt from `color-no-hex`.

## Affected files
`src/providers/SchoolProvider/SchoolTheme.tsx`, `src/styles/{globals.scss,semantic.scss}`, `src/pages/DevThemePage/*`, Tailwind color mapping

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §16.5, §2.2
- `sunland-website-project/design-reference/assets/theme-default.css` (token names), `theme.js`
- `sunland-design-pdfs/04_theming/*.pdf` (what other schools should look like)
