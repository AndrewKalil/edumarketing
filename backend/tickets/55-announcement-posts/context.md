# Backend 55 — Announcement posts

## Parent
`tickets/62-announcements-feed/context.md`

## Why
Announcements become posts. A post may be just a photo, so `title` and `body_md` can no longer be required.

## End state
- `announcements.title` and `body_md` are nullable.
- A row must have a non-blank title, or a non-blank body, or an image (`announcements_has_content` check).
- A blank `slug` is filled automatically, so photo-only posts need no slug typed.
- `public_api.announcements` exposes the nullable fields and the newest-first order key the site needs.
- Existing rows are untouched and still valid.

## Builds on
- `backend/supabase/migrations/20260101001700_announcements_documents.sql`
- `backend/supabase/migrations/20260101005300_public_api_core.sql`

## References
- `docs/schema.md` §2.6
