# Ticket 12 — Announcements

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
`/announcements` (list) and `/announcements/:slug` (detail) are the public news area. Detail pages must return correct Open Graph tags even for an announcement published after the last build, so Facebook previews work.

## What you will have at the end
List with pinned first and newest next; detail with image, body (Markdown), optional link and attachment; states: empty list, no longer available (expired/removed), loading and error.

## What this builds on
Tickets 00–03, 05; backend 08, 19; ticket 15 for the Open Graph function.

## Key concepts
**Detail routes for new announcements.** The static build only knows announcements existing at build time. A Cloudflare Pages Function (`functions/announcements/[slug].ts`) fetches the announcement from `public_api` and rewrites the shell's `<title>` and `og:*` tags with `HTMLRewriter` (design doc §6); the React app then renders the content client-side. Unknown or expired slug → the "no longer available" page with HTTP 404/410 semantics.

**Markdown.** `react-markdown` with `skipHtml` and an element whitelist; links to other domains open in the same tab with `rel="noopener noreferrer"` except PDFs (design doc §9).

## Affected files
`src/pages/{AnnouncementsPage,AnnouncementDetailPage}/*`; `functions/announcements/[slug].ts`; `src/components/Markdown/*`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.9
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.11, §5.2, §5.5, §5.6
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §6, §9
- `sunland-design-pdfs/02_public-states/08_announcements-list.pdf` … `12_announcement-loading-and-error.pdf`
