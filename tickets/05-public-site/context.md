# Ticket 05 — Public site

## Why this ticket exists
The public marketing site that visitors, parents and search engines see. It reads only from `public_api`, renders every state (empty, partial, expired, loading, error) and is pre-rendered for SEO and Facebook previews.

## Goals
- Services layer over `public_api`
- Per-school theme injected as CSS variables
- Site shell: top bar, header, dropdown, mobile menu, footer
- 8 pages + announcements + 404, desktop and 390px phone
- All content states from the design system
- Pre-rendering (SSG), per-route head tags, sitemap, robots, JSON-LD
- Contact form wired to the `contact` edge function

## Scope
In: `apps/web`. Out: admin, backend.

## What this builds on
Tickets 02 (public_api), 04 (domain), 09 (contact function).

## Children (all under `apps/web/tickets/`)
`00-app-setup`, `01-services-public-api`, `02-theme-injection`, `03-site-shell`, `04-home`, `05-about`, `06-academics`, `07-admissions`, `08-athletics`, `09-calendar`, `10-resources`, `11-contact`, `12-announcements`, `13-not-found`, `14-empty-and-error-states`, `15-ssg-seo`, `16-preview-mode` (web side of the admin preview)

## References
- `sunland-design-pdfs/01_public-site/`, `02_public-states/`, `04_theming/`
- `sunland-website-project/docs/03_DESIGN_SPEC.md` (layouts, tokens)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3, §5, §6, §13
- `sunland-website-project/design-reference/*.html`, `assets/site.css`, `assets/site-states.css`
