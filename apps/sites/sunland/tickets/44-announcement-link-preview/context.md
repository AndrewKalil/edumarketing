# Site 44 — Link preview for announcement pages

## Parent
`tickets/56-tier-two-launch/context.md`

## Why
A link shared to Facebook should show the post's headline, text and photo. The pre-rendered pages carry a title but no Open Graph tags, and Facebook does not run JavaScript.

## End state
Each pre-rendered `/announcements/:slug` page has Open Graph tags with the post's title, a short text and its photo (the school crest when the post has no photo).

## Limit
Only pages written at build time get the tags. A new post has them after the site rebuilds on publish (`backend/tickets/25-edge-trigger-rebuild`), which needs the deploy hook set up. Facebook keeps the first preview it reads, so sharing before the rebuild finishes can leave a bare link; the Facebook Sharing Debugger refreshes it.

## Builds on
- `apps/sites/sunland/tickets/14-seo-and-rebuild`, `27-announcements-feed`
- `apps/admin/tickets/113-facebook-share`

## References
- `apps/sites/sunland/src/entry-server.tsx`, `src/routes.tsx`
- `apps/sites/sunland/src/providers/SchoolProvider/SchoolTheme/`
- `apps/sites/sunland/src/pages/AnnouncementDetailPage/`
