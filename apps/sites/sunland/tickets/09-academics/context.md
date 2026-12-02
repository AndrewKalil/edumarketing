# Sunland site 09 — Academics

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
`/academics`: elementary and high-school sections with photo and grade groups, the course grid, and the school-day timetable with notes.

## What you will have at the end
Anchors `#elementary`, `#high`, `#courses`, `#day` (promised), the course table built from `course_levels × course_subjects → course_cells`, the timetable, and the partial states.

## What this builds on
Tickets 00–04, 07 (`EmptyNote`); backend 47.

## Key concepts
**Table from cells.** Columns = non-archived levels by `sortOrder`; rows = non-archived subjects; each cell looked up by `(subject, level)`, blank when missing. The table is responsive: at ≤ 960px it becomes stacked blocks per subject (design spec §3.10).

**Fixed copy:** page head, elementary and high school sections with photos, notes under the course table and school day.

**Several timetables.** Each `timetable_schedules` row is its own table with its heading.

## Affected files
`src/pages/AcademicsPage/*`; subcomponents `DivisionSection/`, `CourseTable/`, `Timetable/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.3, §3.10
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.5, §13.1
- `sunland-design-pdfs/01_public-site/05_academics.pdf`
