# Domain 25 — Announcement posts

## Parent
`tickets/62-announcements-feed/context.md`

## Why
Admin and site must agree on what a valid post is, how many reach the hero, and what kind of post a row is. SQL (backend 55) mirrors the rule.

## End state
- `ANNOUNCEMENT_HERO_LIMIT = 6` constant, mirrored by a note in backend 55 (no SQL function needed: the limit is a site display rule).
- `isAnnouncementPostValid({ title, bodyMd, imageMediaId })` is true when any is non-blank.
- `getAnnouncementPostKind(post)` returns `AnnouncementPostKind.PhotoOnly | TextOnly | TextAndPhoto`.
- `getHeroAnnouncements(posts, { now })` returns visible posts, pinned first then newest first, at most the limit.
- Announcement types accept `title: string | null` and `bodyMd: string | null`.

## Builds on
- `packages/domain/src/visibility/` (`isAnnouncementVisible`, sort helpers)
- `backend/tickets/55-announcement-posts`

## References
- `packages/domain/src/gallery/` (constants + helpers layout to copy)
