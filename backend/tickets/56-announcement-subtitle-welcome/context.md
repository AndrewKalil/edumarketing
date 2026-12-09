# Backend 56 — Announcement subtitle and welcome flag

## Parent
`tickets/63-welcome-announcement/context.md`

## Why
The welcome block needs a subtitle line and a way to mark exactly one announcement as the welcome announcement.

## End state
- `announcements.subtitle text null`, non-blank when set.
- `announcements.is_welcome boolean not null default false`.
- At most one non-archived welcome announcement per school. A publish that leaves two is refused with a clear message; a publish that moves the flag from one to another succeeds.
- `public_api.announcements` exposes `subtitle` and `is_welcome`.
- `is_pinned` and existing rows are untouched.

## Builds on
- `backend/tickets/55-announcement-posts`
- `backend/supabase/migrations/20260101009200_announcement_alt_guard.sql` (same deferred-trigger pattern)

## References
- `docs/schema.md` §2.6, §2.11
