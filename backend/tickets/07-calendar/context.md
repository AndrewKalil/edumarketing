# Ticket 07 — Calendar (terms and events)

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Terms and events drive the Calendar page, the Home "Coming up" list and the dashboard. They show the full pattern for a standard content table (standard columns, constraints, computed state) so the following tickets can be briefer.

## What you will have at the end
Migration `0007_calendar.sql`:
- `terms` (per school year) and `events`
- Constraints: dates ordered, image requires media, unique term name per year
- Computed state in SQL helpers, not columns: upcoming/past events
- Policies via `apply_content_policies` (section `terms`, section `events`)

## What this builds on
Tickets 04, 05, 06.

## Key concepts
**Nothing about expiry is stored.** "Past" and "upcoming" are functions of `now()` and the event's end (or start). Public views (ticket 19) expose `is_past`; the admin list computes the same badge with `packages/domain` rules.

**All-day events.** `starts_at` holds midnight in the **school's** timezone expressed in UTC; `is_all_day = true` tells the UI to ignore the time. The event counts as upcoming until the end of its last day in the school's timezone (`04_TECHNICAL_DESIGN.md` §4). The SQL helper `event_is_past(...)` takes the timezone from `schools`.

**`is_hidden`.** A published event can be kept off the site without unpublishing. It still appears in the admin.

## Affected files
- `backend/supabase/migrations/0007_calendar.sql`
- `backend/supabase/tests/database/0007_calendar.test.sql`

## References
- `docs/schema.md` §2.6
- `sunland-website-project/supabase/schema.sql` lines 99–135
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.8 (calendar edge cases), §11.6–11.8
- `sunland-design-pdfs/03_admin/10_events-list.pdf`, `11_event-edit-validation-errors.pdf`, `02_public-states/07_calendar-past-and-tbc.pdf`
