# Sunland site 14 — Pre-rendering and SEO

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
A client-only React app sends an empty page to Google and Facebook. Every public route must be pre-rendered to static HTML at build time, hydrated on the client, and carry correct head tags.

## What you will have at the end
- Static HTML for every public route, including existing announcement slugs
- Per-route title, description, canonical, Open Graph and Twitter tags
- `sitemap.xml`, `robots.txt`, `School` JSON-LD on Home
- A Cloudflare Pages Function giving link previews to announcements published after the last build
- Publishing triggers a rebuild of this site only

## What this builds on
Tickets 00–12; backend `25-edge-trigger-rebuild`, `27-ci-and-environments`.

## Key concepts
**Pre-rendering already exists** (ticket 00). This ticket adds what search engines and link previews need.

**Rebuild triggers.** Publishing calls backend `trigger-rebuild`, which calls this site's deploy hook. A daily rebuild keeps dated content fresh.

**Build only when needed.** The hosting project watches `apps/sites/sunland`, `packages/domain` and `backend/types`.

**Title format:** `Page name | School name`; Home: `School name | Location`.

## Affected files
`apps/sites/sunland/{src/routes.tsx,src/components/PageHead/,scripts/generate-sitemap.ts,functions/announcements/[slug].ts}`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §3, §6, §7b
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §8 (accessibility), §5
- Backend tickets `25-edge-trigger-rebuild`, `27-ci-and-environments`
