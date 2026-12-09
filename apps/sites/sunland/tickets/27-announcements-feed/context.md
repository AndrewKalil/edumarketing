# Sunland 27 — Announcements feed page

## Parent
`tickets/62-announcements-feed/context.md`

## Why
Families expect to scroll recent news with photos in place, as on a Facebook page, instead of a list of links.

## End state
- `/announcements` is one centred column (max 680px) on the tint background: title "Announcements", then post cards, newest first, pinned first.
- A card: crest + school name + date (+ "Pinned" chip), headline (optional), text (rendered markdown, full), full-width photo, or an attachment row (file name, size, opens the PDF), or a link button. A **photo-only** post is only the header and the photo.
- Footer actions on text posts: **Copy link** (to `/announcements/:slug`) and **Share** (Web Share API where available, else Copy link). No comments, no reactions.
- First 10 posts are in the pre-rendered HTML. More load on scroll; a **Show older announcements** button is always present as the keyboard and no-script fallback. Pagination component and `?page=` param are removed.
- `/announcements/:slug` stays (share links) and renders the same card, full width of the column, plus a back link. Posts with no headline use "Announcement from <date>" as the page title.
- Gone/expired slug behaviour from ticket 05 is unchanged.
- Empty state: existing `EmptyNote`.
- 390px: cards go edge to edge, no sideways scroll.

## Builds on
- `packages/domain/tickets/25-announcement-posts`
- `apps/sites/sunland/tickets/05-announcements`, `apps/sites/sunland/tickets/26-hero-announcements`

## References
- Canvas board "2 · Sunland announcements: feed"
- `apps/sites/sunland/src/pages/AnnouncementsPage/`, `AnnouncementDetailPage/`, `components/Markdown/`, `components/SmartImage/`
