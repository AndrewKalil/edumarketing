# Admin ticket 37 — Events: Google-Calendar UI

## Parent

`tickets/36-events-calendar-redesign`

## Why

The current events list (month-grouped HTML table) is functional but not time-aware. Editors need to see upcoming events in a calendar grid to plan conflicts, spot gaps, and add events quickly. Google Calendar's feel — time-grid week/day views, click-to-add, natural navigation — is the target.

## End state

- Events page renders a full calendar grid (react-big-calendar) with Month / Week / Day / Agenda views and a custom Year view (12 clickable month boxes).
- View switcher and category filter live in the topbar (via `useSetTopBarActions`).
- Clicking an empty slot opens an inline quick-add popover with core fields (title, times, category, place). Save commits a draft row; closing untouched discards nothing. "More options" navigates to the full edit page.
- Clicking an existing event chip navigates to its edit page.
- Events are coloured by category using CSS `var(--color-*)` brand tokens.
- Year view: 12 month boxes; clicking a box navigates to that month in Month view.
- The old EventsMonthGroup / EventRow table is removed.

## Builds on

- `apps/admin/tickets/36-events-fields` — CalendarEvent must have new fields
- `apps/admin/tickets/35-remove-edit-lock` — fields must be always editable

## References

- `apps/admin/src/pages/EventsPage/` — full rewrite
- `apps/admin/src/hooks/useEventOverlay/` — data source (unchanged)
- `apps/admin/src/hooks/useAutosaveRow/` — createRow for quick-add
- `react-big-calendar` — calendar engine (new dependency + `@types/react-big-calendar`)
- `dayjs` — localizer (direct dependency to add)
