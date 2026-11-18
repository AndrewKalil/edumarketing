# Ticket 15 — Pre-rendering and SEO

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
A client-only React app sends an empty page to Google and Facebook. Every public route must be pre-rendered to static HTML at build time, hydrated on the client, and carry correct head tags.

## What you will have at the end
- Static HTML for every public route (including `/announcements` and existing announcement slugs), hydrated with the same React tree
- Per-route title, description, canonical, Open Graph and Twitter tags; title format `Page name | School name`
- `sitemap.xml`, `robots.txt` (disallow nothing public; admin is a different app), JSON-LD `School` on Home
- Build-time data loading from `public_api`; `404.html`
- Lighthouse CI gate (≥ 90 mobile in every category on Home and Resources)

## What this builds on
Tickets 00–14.

## Key concepts
**Library spike first (half a day).** Preferred: `vite-react-ssg`. Verify it works with react-router-dom v7 and React 19; if not, fall back in this order: React Router's own prerender, then a small script using `react-dom/server` per route. Record the decision in this ticket's `technical-implementation.md` before building on it.

**Data at build time.** Route loaders call the same service functions; the loader result seeds react-query's `initialData` (ticket 01).

**Rebuild triggers.** Publishing → backend `trigger-rebuild` (ticket 25) → Cloudflare deploy hook. A daily rebuild keeps time-based content fresh; the client recomputes it anyway.

**Title format** (design doc §3): `Page name | School name`; Home: `School name | Location` (location from the top-bar location setting).

## Affected files
`apps/web/{vite.config.ts,src/routes.tsx,src/components/PageHead/*,scripts/generate-sitemap.ts}`, `public/robots.txt` (generated), `lighthouserc.json`, `.github/workflows` (Lighthouse job added to `ci.yml`)

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §3, §6, §7b
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §8 (accessibility), §5
- Backend tickets `25-edge-trigger-rebuild`, `27-ci-and-environments`
