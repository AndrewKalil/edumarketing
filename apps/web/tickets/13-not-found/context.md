# Ticket 13 — 404 page

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
A friendly, on-brand "page not found" with useful links, and the school-not-configured page, both noindex.

## What you will have at the end
`*` route renders the 404 within the site shell; the no-school page uses no school branding; both set `noindex` and the right status in the SSG output (`404.html`).

## What this builds on
Tickets 00–03.

## Affected files
`src/pages/NotFoundPage/*`, `src/pages/SchoolNotConfiguredPage/*`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.12
- `sunland-design-pdfs/02_public-states/14_404.pdf`
