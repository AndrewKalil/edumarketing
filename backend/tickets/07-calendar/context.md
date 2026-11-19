# Ticket 07 — Calendar (terms and events)

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Terms and events drive the Calendar page, the Home "Coming up" list and the dashboard. They show the full pattern for a standard content table (standard columns, constraints, computed state) so the following tickets can be briefer.

## What you will have at the end
Migration `20260101002000_calendar.sql`:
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
- `backend/supabase/migrations/20260101002000_calendar.sql`
- `backend/supabase/tests/database/0007_calendar.test.sql` (tests paused)

## As built
- Migration `20260101002000_calendar.sql`, also registering `terms` and `events` in `editable_tables`.
- Differs from the original text: term dates are nullable now (blank = to be confirmed; ticket 29's `alter table` is no longer needed), and `term_dates` / `ends_after_start` are deferred constraint triggers so a multi-step publish can pass through an out-of-order state. Term names are unique among non-archived terms.
- Smoke-tested in SQL as `admin@dev.local`: year create, blank term then name and dates, blank event then title, an event moved to a later week (start then end), publish of 10 changes; a bad end date fails the dry run with `ends_after_start`; `event_is_past` cases for timed and all-day (Nassau).
- Not covered: pgTAP tests (paused).

## References
- `docs/schema.md` §2.6
- `sunland-website-project/supabase/schema.sql` lines 99–135
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.8 (calendar edge cases), §11.6–11.8
- `sunland-design-pdfs/03_admin/10_events-list.pdf`, `11_event-edit-validation-errors.pdf`, `02_public-states/07_calendar-past-and-tbc.pdf`
- Follow-up `20260101002100_defer_date_order_checks.sql`: the same deferred check now covers `announcement_expiry` and `year_dates` (and the school-year no-overlap exclusion, with order-safe bounds). Deferred triggers fire once per queued row version, so each function re-reads the row by id instead of trusting `new`; the calendar triggers were changed to do so. Verified on live rows: moving start then end (events, terms, school years) and publish then expiry (announcements) publish; a bad order still fails the dry run.
