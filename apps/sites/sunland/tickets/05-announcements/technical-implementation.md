# Sunland site 05 — Technical implementation

## Pages
`AnnouncementsPage`: query `announcements` (view already filters visibility), sort with `sortAnnouncements`; cards show date (`formatLongDate`), title, excerpt (first 160 plain-text characters via `getPlainTextExcerpt`, added to `packages/domain` so ticket 14 can reuse it), image. `AnnouncementDetailPage`: `useAnnouncement(slug)`; states `loading` (skeleton), `error` (error block with retry), `notFound` (no longer available), `found`.

## As built
- `getPlainTextExcerpt` and `toPlainText` live in `packages/domain/src/text`.
- Announcements known at build time are pre-rendered; newer addresses are fetched in the browser.
- The view returns only live announcements, so an unknown address and an expired one both show "no longer available". Real 404 and 410 status codes depend on the host (ticket 14).
- Shared components added: `PageHead`, `EmptyNote`, `DownloadLink`, `ErrorBlock`, `Markdown`.
