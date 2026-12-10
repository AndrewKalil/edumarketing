# Admin 107 — Honours list

## Parent
`tickets/73-section-menus/context.md`

## Why
Honours should feel like Academic achievements.

## End state
- Search bar and Year / Status chips in the sticky bar. One white sheet, honours grouped by year label (newest first) with count subtitle.
- Row: drag handle (hover/focus), thumbnail, title, one-line excerpt, then the one exception: "Needs a photo" or a Featured star. Archive icon on hover/focus; Restore in the Archived view.
- Click a row opens the dialog (108). No inline editing on the list.
- Drag reorders within a year; disabled while filtering.
- Empty state like achievements. Footer helper text.

## Builds on
`AcademicsPage/AchievementsSection/*` (copy structure, not code), `HonourYearGroup`, `FilterChip`, `SearchBar`, `SortableList`, `SheetGroup`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
