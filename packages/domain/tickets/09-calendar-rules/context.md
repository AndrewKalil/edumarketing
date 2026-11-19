# Ticket 09 — Calendar rules

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
The events and term-dates screens (admin 17) and, later, the public Calendar need the same event and term rules. Ticket 02 listed `isEventPast` / `isEventUpcoming` / `sortEvents` but they were never written, and the zone helpers only handled midnight. This adds them so the admin does not invent its own.

## What you will have at the end
- `isEventPast`, `isEventUpcoming`, `sortEvents`, `groupEventsByMonth` (month headings of the list), mirroring SQL `event_is_past` (backend 07)
- `getOverlappingTerms` for the term board's warning
- `EventCategory` enum (parity-checked against the DB enum) and `EVENT_CATEGORY_LABELS`
- `zonedDateTimeToUtc` and `getZonedDateTimeParts`: a wall-clock date and time in the school's zone to and from a UTC instant (`zonedDateToUtc` is now midnight through the first)

## What this builds on
Tickets 01, 02 (visibility), 04 (dates); backend 07.

## Key concepts
**Time and zone are passed in.** `EventContext` is `{ now, timezone }`. All-day events are past only once their last day in the school's zone is over (compared as `YYYY-MM-DD` school dates). Hidden is not past: `isEventUpcoming` is false for hidden and archived events, `isEventPast` ignores both.

**Blank term dates never overlap.** Terms are compared as plain `YYYY-MM-DD` strings, inclusive on both ends.

## Affected files
`packages/domain/src/calendar/*`, `packages/domain/src/dates/{dates.ts,dates.types.ts}`, `packages/domain/src/enums/*`

## As built
Written as specified. Tests are paused project-wide, so the golden cases (DST days, Auckland) are not written yet.
