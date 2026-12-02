# Sunland site 05 — Announcements

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
`/announcements` (list) and `/announcements/:slug` (detail) are the public news area. Link previews for newly published announcements come with ticket 14.

## What you will have at the end
List with pinned first and newest next; detail with image, body (Markdown), optional link and attachment; states: empty list, no longer available (expired/removed), loading and error.

## What this builds on
Tickets 00–04; backend 19.

## Key concepts
**Detail routes for new announcements.** The build only knows announcements that existed then. A newer slug is fetched in the browser. Unknown or expired slug shows the "no longer available" page.

**Markdown.** `react-markdown` with `skipHtml` and an element whitelist; links to other domains carry `rel="noopener noreferrer"`.

## Affected files
`src/pages/{AnnouncementsPage,AnnouncementDetailPage}/*`, `src/components/Markdown/*`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.9
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.11, §5.2, §5.5, §5.6
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §6, §9
- `sunland-design-pdfs/02_public-states/08_announcements-list.pdf` … `12_announcement-loading-and-error.pdf`
