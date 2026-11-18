# Ticket 09 — Technical implementation

`groupEventsByMonth(events, context)` util: sorts with `sortEvents`, groups by school-local month label, marks `isPast` per event. Past events stay on the page for the **current school year** only (older ones are excluded by date range from the current year's `startsOn`/`endsOn`; if no current year, fall back to the derived label). `EventRow` renders a `<time dateTime>` with the zoned date; muted style for past via a class, plus visually hidden "Past event" text for screen readers (do not rely on colour alone).

Hidden events (`isHidden`) never arrive (filtered in the view).

## Tests
Past/upcoming split around `now`; stale-build simulation (advance `now`); all-day boundaries across UTC midnight; month grouping in Nassau vs UTC; blank-term-date copy; empty states; axe.
