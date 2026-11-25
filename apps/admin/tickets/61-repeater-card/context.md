# Admin ticket 61 — RepeaterCard

## Parent

`tickets/44-admissions-redesign`

## Why

Admissions, Academics (timetable) and About all edit short ordered lists. One generic card avoids three copies.

## End state

`~components/RepeaterCard`: a `CardSection` holding a `SortableList` of rows with inline autosaving fields, an overflow menu per row (Move up, Move down, Duplicate, Remove), a dashed "Add" button that focuses the new row's first field, a "Needs confirming" chip per row, an empty state, a soft warning above 12 rows and a count in the header. `UndoToast` moves from `pages/TermsPage` to `~components/UndoToast` (Terms imports it from there).

## Technical implementation

- Props: `{ title, description, tableName, rows, columns, itemLabel, addLabel, empty, onReorder, … }`; `columns: RepeaterColumn[]` with `{ field, label, placeholder, isMultiline?, width? }` (`field` is the snake_case column).
- Rows are overlay rows (`useOverlayRows`). Edits go through `useAutosaveField` (blur). Add/duplicate use `useAutosaveRow.createRow`; Remove uses `archiveRow`, or `deleteRow` when the row was made in this draft, then `message.open` with `UndoToast` (6 s) bound to `restoreRow`.
- Move up/down call `useAutosaveList.reorder` and announce "Moved to position N of M" in an `aria-live` region.
- Chip uses `hasPlaceholderText` from `@edumarketing/domain` over every column value.
- Read-only (`useIsReadOnly`) hides grips, menus and the add button and disables fields.

## QA

- [ ] Add focuses the new row's first field
- [ ] Drag and menu reorder both persist; announcement reads "Moved to position 2 of 5"
- [ ] Remove shows Undo for 6 s; Undo restores
- [ ] Bracketed text shows the chip
- [ ] Empty state shows title, hint and Add
- [ ] Read-only disables everything
