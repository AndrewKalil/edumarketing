# Admin ticket 64 — Timetable card

## Parent

`tickets/45-academics-redesign`

## Why

The School day card is a short ordered list (time, activity). `RepeaterCard` (ticket 61) already covers it; this ticket adds only what the mockup needs on top.

## End state

A "School day" card on the Academics board: title, description "Monday to Friday. Times show exactly as typed, for example 7:45 am.", a plus icon in the header, rows with labelled **Time** (narrow, placeholder `7:45 am`) and **Activity** (grows, placeholder "What happens") fields, grip, "Needs confirming" chip, overflow menu (Move up, Move down, Duplicate, Remove with undo). Footer note: "Notes under the course table and the school day, such as chapel and late arrival, are edited in Page text" with a link to Page text. Empty state: "No times yet / Add the first time of the school day."

## Change after review: one card per schedule

The page renders one School day card for each schedule (`timetable_schedules`), titled by its editable heading (autosaves on blur). Layout: two cards per row from desktop width up, each taking half; stacked on tablet and phone. A plus in the section area adds a schedule (hidden at 3); each card has a remove (archive with the 6 s undo; the dialog states how many times it holds when it has any). The slots of a card are `RepeaterCard` rows filtered by `schedule_id`; new rows are created with that `scheduleId`. Empty state: "No times yet". The Page text footer note appears once, under the last card row, not on every card.

## Builds on

Admin 61 (`RepeaterCard`, `UndoToast`).

## Technical implementation

- If `RepeaterCard` lacks a header-action slot or a footer-note slot, add them to it (small, backwards compatible with Admissions). Admissions currently uses a footer "Add" button; the header plus is opt-in via a prop.
- `TimetableCard` (page subcomponent) is configured through `TIMETABLE_COLUMNS` and copy in `AcademicsPage.constants.ts`. Table `timetable_slots`; columns `time_text` (width 110px), `activity`.
- The Page text link uses the route constant from `~constants`; no inline path.

## QA

- [ ] Plus adds a row and focuses Time
- [ ] Reorder by drag and by menu persists
- [ ] Remove shows Undo for 6 s
- [ ] Bracketed text shows the chip
- [ ] Page text link opens Page text
- [ ] Read-only disables everything
