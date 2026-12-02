# Sunland site 05 — Technical implementation

## Pages
`AnnouncementsPage`: query `announcements` (view already filters visibility), sort with `sortAnnouncements`; cards show date (`formatLongDate`), title, excerpt (first 160 plain-text characters via `getPlainTextExcerpt`, added to `packages/domain` so ticket 14 can reuse it), image. `AnnouncementDetailPage`: `useAnnouncement(slug)`; states `loading` (skeleton), `error` (error block with retry), `notFound` (no longer available), `found`.
