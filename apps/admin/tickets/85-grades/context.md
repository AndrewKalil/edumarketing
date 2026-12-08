# Admin 85 — Grades

## Parent
`tickets/60-academics-structure/context.md`

## Why
Grades describe what the school offers and drive the website's course filter. Each belongs to a division.

## End state
- **Grades** section: one white rounded sheet with a group per division (in tree order, leaf divisions only and any division that already has grades). Group header: division name, "Led by <name>" or "No leader yet", and an "Add grade" text button.
- Rows (64px): photo thumbnail, title, first line of the description (or "No description yet"). Drag handle and Archive appear on hover and keyboard focus. Only exceptions are flagged: amber dot "Needs a description" when empty, "Hidden" with an eye-off icon when not shown on the website.
- An empty division shows "No grades yet. Add one to show it on the Academics page."
- Drag reorders within a division. Moving a grade to another division is done in its dialog.
- Clicking a row opens the **grade dialog**: Title, Division (tree select), Description, Photo, Show on website, header Archive and Delete, Done. Delete is disabled with "Remove it from its courses first" while courses use it.
- Title badge counts grades; the top-bar plus adds a grade to the first division.

## Builds on
- `apps/admin/tickets/83-academics-sections`, `apps/admin/tickets/84-divisions-chart` (division data)
- `apps/admin/src/components/SortableList`, `useAutosaveList`, `useAutosaveField`, `ImageField`
- `backend/tickets/52-academics-structure`, `packages/domain/tickets/23-academics-structure`

## References
- Canvas board "Admin · Grades": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
