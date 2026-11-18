# Ticket 24 — Technical implementation

`useCourseGrid()`: overlay of levels, subjects, cells → `buildCourseGrid` (shared util with the web app, placed in `packages/domain` as `buildCourseGrid` to avoid duplication; add to the web ticket's import when implementing). Cell input uses `useAutosaveField` with `tableName: "course_cells"` and a **find-or-create** `rowId`: `getCellRowId(subjectId, levelId)` looks up the overlay; if absent, `createRow("course_cells", { subject_id, level_id, text })` then subsequent edits update that row.

Timetable: `RepeaterCard` over `timetable_slots` (time_text, activity). Notes: `academics.day` page-section `note_md` is edited in Page text (linked), shown read-only here with an edit link.

## Tests
Add/remove/reorder columns and rows; cell find-or-create and update; confirm dialog count; column limit warnings; mobile card layout; timetable repeater; undo of a column removal before publish; axe; 390px.
