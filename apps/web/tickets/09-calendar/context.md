# Ticket 09 — Calendar

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
`/calendar`: term dates, events (upcoming and the school year's past ones muted), and holidays; the page with the most time-sensitive behaviour.

## What you will have at the end
Anchors `#terms`, `#events`, `#holidays`; term table with "dates to be confirmed" states; events grouped by month with past ones muted; holiday list from events of category `holiday`.

## What this builds on
Tickets 00–03, 05; backend 07, 15, 29 (blank term dates).

## Key concepts
**Past is computed on the client** after hydration with `isEventPast(event, { now, timezone })`; the pre-rendered HTML may be stale.

**Dates in the school's timezone** via `packages/domain` formatters; all-day events show date only; ranges per §3.5.

**Blank term dates** show "Dates to be confirmed" (copy from §13.1), not empty cells.

## Affected files
`src/pages/CalendarPage/*`; subcomponents `TermsTable/`, `EventsList/`, `EventRow/`, `HolidaysList/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.6, §3.9, §3.10
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §5.7 (muted past), §6.8, §3.5
- `sunland-design-pdfs/01_public-site/08_calendar.pdf`, `02_public-states/06_calendar-empty.pdf`, `07_calendar-past-and-tbc.pdf`
