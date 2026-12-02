# Ticket 19 — Public API: core

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
Visitors are anonymous. They must never read base tables, so everything a school website needs is exposed through the `public_api` schema. Visibility rules are applied once, in SQL. This ticket covers what the shell and Home need; tickets 46 and 47 add the rest.

## What you will have at the end
- Anonymous users have no privileges on `public` tables
- Views `schools`, `announcements`, `events`, `people`
- RPCs `get_school_by_hostname`, `get_upcoming_events`, `get_site_version`
- Regenerated types including `public_api`

## What this builds on
Migrations up to `20260101005200_admissions_year`.

## Key concepts
**Views, not anon RLS.** Visibility depends on joins and time. Views run as their owner and bypass RLS, so every filter must be written in the view. No audit or consent columns.

**Live means published.** Live tables are written only by `publish_changes()`, so views filter archived, hidden, expired and consent, not drafts.

**Multi-school.** Every view carries `school_id` and `school_slug`. Only active schools appear.

## References
- `docs/schema.md` §2.3, §2.12
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4
