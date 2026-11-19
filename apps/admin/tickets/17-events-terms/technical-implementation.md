# Ticket 17 — Technical implementation

**Events** table `events`: `title` [blur], `category` [change], `place` [blur], `description_md` [blur], `starts_at` [change], `ends_at` [change], `is_all_day` [change] (when turned on, `starts_at` is normalised to local midnight in UTC through `zonedDateToUtc`), `is_hidden` [change], `image_media_id` [confirm].

`DateTimeField` (shared): wraps `DateTimePicker`/`DatePicker`/`TimePicker` from shared-components, converts between school-local input values and UTC ISO on commit; shows "(Freeport time)" via a form-level `TimezoneNote`.

List grouping: `groupEventsByMonth` and `isEventPast` from `packages/domain` (ticket `09-calendar-rules`), plus the tab filters in `EventsPage.utils`; "Past this year" uses the current school year's date range.

**Terms** table `terms` + `school_years` selector (`school_year_id` fixed per page). "Add 2027–28" is the year rollover wizard shortcut (ticket 33), not an inline create. "Copy from 2025–26" calls a client helper that records `create` changes with names and null dates (or uses `start_school_year_to_draft` when run from the wizard). Overlap check `getOverlappingTerms(terms)` is in `packages/domain` (ticket `09-calendar-rules`). Reordering uses the admin's own `SortableList` (handle + keyboard), not the shared `DragSortCardList`.

## Tests
- Start/end validation messages; all-day normalisation across DST boundaries
- Past-start warning only for new events
- Duplicate adds "(copy)" and a new id; category chips; hidden toggle; list tabs and month grouping
- Terms: add/reorder/remove with undo toast; blank dates allowed; overlap warning; copy from previous year
- Timezone label appears once per form
- axe; 390px
