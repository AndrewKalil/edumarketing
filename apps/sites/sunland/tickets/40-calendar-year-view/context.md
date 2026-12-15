# Sunland site 40 — Three-month events and full-year calendar

## Parent
`tickets/76-calendar-year-view/context.md`

## Why this ticket exists
The Events section lists the whole school year, so this month is hard to find.

## What you will have at the end
- `/calendar`, Events: previous, current and next month, and "View the full year".
- `/calendar/view`: one calendar grid per month of the school year, with events, holidays, term dates and today marked, every day the same size. On phones, a day-by-day list.

## Builds on
`06-calendar`, `21-calendar-pdf`; `packages/domain/tickets/22-calendar-export`.

## References
- Design: `design/events-section.html`, `design/calendar-year-view.html`, and https://claude.ai/artifact/1VE8kwFBNUiPhZ3fvXVG12
- `apps/sites/sunland/src/pages/CalendarPage`
- `packages/domain/src/calendar/calendarExport.ts` (`buildCalendarEntries`, `buildMonthGrids`)

The mockups are static. Where they differ from `technical-implementation.md`, the latter wins (the page header reuses the existing split Subscribe button rather than two separate buttons).
