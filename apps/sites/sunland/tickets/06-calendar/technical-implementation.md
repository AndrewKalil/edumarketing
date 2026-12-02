# Sunland site 06 — Technical implementation

`groupEventsByMonth(events, context)` util: sorts with `sortEvents`, groups by school-local month label, marks `isPast` per event. Past events stay on the page for the **current school year** only (older ones are excluded by date range from the current year's `startsOn`/`endsOn`; if no current year, fall back to the derived label). `EventRow` renders a `<time dateTime>` with the zoned date; muted style for past via a class, plus visually hidden "Past event" text for screen readers (do not rely on colour alone).

Hidden events (`isHidden`) never arrive (filtered in the view).

## Services
Add `terms`; extend `events`.

## Team link
`EventCard` takes `teamLink` computed with `getEventTeamLink`; react-router-dom `Link`; copy constants in `src/constants/copy/`. Events also show their link and document when set.
