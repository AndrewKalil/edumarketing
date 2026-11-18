# Ticket 19 — Public API

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Visitors are anonymous. They must never read base tables, so everything the public site needs is exposed through a separate `public_api` schema of views and RPCs. The views apply the visibility rules once, in SQL (published, not archived, not expired, student consent, current year), so a mistake in the web app can never leak a draft or an unconsented student.

## What you will have at the end
Migration `0019_public_api.sql`:
- Schema `public_api` and grants (`anon`, `authenticated` may `select` only here)
- One view per public data set, returning **resolved** image columns (`image_path`, `image_alt`, `image_position`) by joining `media`, so the web never deals with media ids
- RPCs: `get_school_by_hostname`, `get_current_lunch_week`, `get_upcoming_events`, `get_site_version`
- Revokes: `anon` has no privileges on `public` tables

## What this builds on
Tickets 02–16.

## Key concepts
**Why views and not RLS for anon.** Visibility depends on joins and time ("announcement not expired", "student in the school's current year", "lunch week for this Monday"). Views express that directly and can be tested as plain queries.

**Definer views.** Views run as their owner and bypass RLS on the base tables, which is why *every* filter must be written in the view and covered by a test. Views only expose columns the public site needs (no audit columns, no `created_by`).

**Multi-school.** Every view carries `school_id` and the school's `slug`, so the web app filters with `where school_slug = :slug`. Only schools with `is_active` are exposed.

**Computed state exposed as columns**: `is_past` on events, `is_pinned`, `is_expired` is never exposed because expired rows are simply not returned.

**Lunch current week.** On Monday–Friday: the published week whose Monday is this week (school timezone). On Saturday/Sunday: next week if published, else this past week, labelled `last`. Returns one JSON document with nested days and items.

## Affected files
- `backend/supabase/migrations/0019_public_api.sql`
- `backend/supabase/tests/database/0019_public_api.test.sql`

## References
- `docs/schema.md` §2.3 (anonymous visitor), §2.12 (visitor flow)
- `sunland-website-project/supabase/schema.sql` lines 600–688
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4 (visibility table), §5.4
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3.6 (ordering), §6 (edge cases per page)
