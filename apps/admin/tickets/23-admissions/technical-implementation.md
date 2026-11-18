# Ticket 23 — Technical implementation

`RepeaterCard` (shared): props `{ title, tableName, rows, columns: FieldDefinition[], emptyState, addLabel, onReorder… }`; rows render inline fields wired with `useAutosaveField` (blur); drag handle + overflow menu (Move up, Move down, Duplicate, Remove); Add focuses the new row's first field; Remove records `archive` (or `delete` for rows created in the same draft) with an undo toast bound to `undoChange`; "Moved to position 2 of 5" live-region announcement. Used for admission steps/dates/fees/required documents here and reused by Academics (timetable) and About.

Four `RepeaterCard` instances configured by constants (`ADMISSIONS_CARDS` in `AdmissionsPage.constants.tsx`) so the page file stays short.

## Tests
`RepeaterCard`: add/focus, inline edit autosave, reorder via drag and via menu, remove + undo toast, empty state; each of the four cards' fields; application form picker; `[to be confirmed]` text accepted; announcements for screen readers; axe; 390px.
