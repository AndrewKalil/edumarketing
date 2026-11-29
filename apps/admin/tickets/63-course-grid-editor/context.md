# Admin ticket 63 — Course grid editor

## Parent

`tickets/45-academics-redesign`

## Why

The Courses card is the one two-dimensional editor in the admin. It must look like the public table so the office edits what parents read.

## End state

A "Courses" `CardSection` on the Academics board (mockup: Courses card).

**Desktop (above 760px):** a bordered, horizontally scrollable grid. Header row: grip spacer, "Subject", one editable heading per grade band with a remove ✕, an "Add column" dashed button (hidden at 5 columns), and a spacer for row actions. Body rows: grip, subject name input (semibold), one cell per band, and a row-end area with the "Needs confirming" chip and the overflow menu (Move up, Move down, Duplicate, Remove). Row hover tints; no other animation.

**Cells** show comma-separated items as small green chips (`splitCourseItems`), bracketed items as amber placeholder chips, and "Not offered" when empty. Click opens an autosizing text area with the raw text; Enter or blur saves and returns to chips; Escape also exits. The stored value is exactly what was typed.

**Mobile (760px and below):** column headings editable at the top with "Add column"; then one card per subject with name, chip, menu and a labelled text area per band.

**Header plus** adds a subject (focuses its name field). Empty state: "No courses yet" with a hint when there are no columns and no subjects, and "No subjects yet" when there are columns only.

**Remove column:** if no subject has text in it, archive immediately; otherwise a confirmation dialog "Remove the 'X' column?" stating "N subjects have text in this column. It leaves the website when you publish. You can undo until then." Then a 6 s `UndoToast`; Undo restores the level and its cells.

**Warnings** (muted amber text under the grid): "Wide tables scroll sideways on phones." above 4 columns; "Long lists are harder for parents to read." above 12 subjects.

**Topbar tags** (via `useSetTitleBadge`): "N subjects", "N times", and an amber "N need confirming" when any subject name, cell, column heading, time or activity has bracketed text.

## Builds on

Admin 61 (`UndoToast`, `SortableList`, chip styling), 64, domain 15, backend 13 and 42.

## Technical implementation

Folder `apps/admin/src/pages/AcademicsPage/CourseGrid/` (sibling subcomponents, one component per file, no `components/` wrapper):

```
CourseGrid/
  CourseGrid.tsx            # composes desktop or mobile by breakpoint, warnings, empty states
  CourseGrid.types.ts
  CourseGrid.constants.ts   # column template, copy strings, TOAST_MS = 6000
  CourseGrid.utils.ts       # buildGridTemplate, rowNeedsConfirming
  CourseGrid.hooks.ts       # useCourseGrid (overlay of levels, subjects, cells + mutations)
  CourseGridHeader/         # heading inputs, remove column, add column
  CourseGridRow/            # grip, name, cells, chip, menu
  CourseCell/               # chips view <-> text area edit
  CourseCards/              # mobile card list
  RemoveColumnDialog/
  index.ts
```

- Data: `useOverlayRows` for `course_levels`, `course_subjects`, `course_cells`; `buildCourseGrid` from the domain.
- Heading, subject name, and cell edits go through `useAutosaveField` on blur. **Cell find-or-create:** `getCellRowId(subjectId, levelId)` looks in the overlay; if none, `useAutosaveRow.createRow("course_cells", { subject_id, level_id, text })`, then later edits update that row. Clearing text writes an empty string (the row stays).
- Add subject / add column / duplicate use `createRow`. Duplicate copies the subject and its cells. Reorder via `useAutosaveList.reorder` (drag through `SortableList`, menu through up/down) with an `aria-live` announcement "Moved to position N of M".
- Remove subject: `archiveRow`, or `deleteRow` if created in this draft, then `UndoToast` bound to `restoreRow`. Remove column archives the level (its cells stay and are ignored while archived).
- All colour via `var(--color-*)` tokens; no hex literals. Use `FormControlLabel` for mobile labels and `Input` from shared-components where it fits; the cell text area and heading input follow the mockup styling through SCSS module with `@apply`.
- Read-only (`useIsReadOnly`): no grips, menus, add buttons or remove ✕; fields disabled; cells not clickable.
- Handlers are `on[Action]Handler` with `useCallback`; no inline function props.

## QA

- [ ] Heading edits save on blur; ✕ on a column with text asks first and states the real count
- [ ] ✕ on an empty column removes it without a dialog and shows Undo
- [ ] Undo restores the column with its cells
- [ ] Typing in an empty cell creates the cell; clearing keeps an empty cell
- [ ] Commas make chips; commas inside `()` or `[]` do not split
- [ ] Bracketed text shows an amber chip and "Needs confirming"
- [ ] A sixth column cannot be added; the fifth shows the wide-table warning
- [ ] Drag and menu reorder both persist and announce the new position
- [ ] Duplicate copies the subject with its cells
- [ ] Mobile shows one card per subject at 390px
- [ ] Read-only disables everything
