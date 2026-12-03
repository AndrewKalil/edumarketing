# Domain 22 — Calendar export rules

## Parent
`tickets/54-calendar-subscribe-pdf/context.md`

## Why this ticket exists
The feed (server) and the PDF (browser) must list the same dates. The rules live once, in `packages/domain`.

## What you will have at the end
Pure functions that turn terms and events into calendar entries, write them as `.ics` text, and lay a month out as weeks.

## Builds on
`09-calendar-rules`, `04-dates`.

## References
- `packages/domain/src/calendar/`
- RFC 5545 (iCalendar)
