# Ticket 18 — Technical implementation

Tables `lunch_weeks`, `lunch_days`, `lunch_items`. Modes: item `name` [blur], `kind` [change], `description` [blur], `price` [blur], `is_special` [change], `dietary_tags` [confirm on chip change], `image_media_id` [confirm]; day `is_no_lunch` [change], `note` [blur]; week `title` [blur], `notes_md` [blur]; reorder items [drop].

`WeekPicker`: Monday-only date picker (disabled non-Mondays), prev/next, "This week" button; the selected Monday comes from the URL (`?week=2026-11-16`); week lookup in the overlay by `week_start`.

`startEmptyWeek(mondayIso)` in `lunch.ts` service builds the batch: new week uuid, five day uuids, then `recordChanges`. Day ids are random uuids (no deterministic scheme).

`getWeekState(week, weekStartDate, context)` returns `Missing | Editable | PastReadOnly` and the banners to show (`NextWeekMissing` when Thursday+ and next week not present, checked in the school's timezone).

`getHolidayHints(events, weekStart)` maps events of category `holiday` to weekdays.

Dietary tags are free-entry chips (`Select mode="tags"` via shared `Select`).

## Tests
- Start empty week produces 1 + 5 creates in one batch; adding an item records a create referencing the day id
- Copy action disabled without a previous week; success appears as a draft week with items
- No-lunch toggle hides items and shows the note; reorder within a day only sends changed positions
- Holiday hint appears and the one-tap action toggles No lunch
- Past week is read-only; school admin gets "Edit anyway"; editor/section editor do not
- Thursday banner logic across the school's timezone boundary
- Publish validation message appears on the review screen for a week with no meals (error text from the database)
- 390px accordion: today open; keyboard operable; axe
