# Ticket 06 — Academics

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
`/academics`: elementary and high-school sections with photo and grade groups, the course grid, and the school-day timetable with notes.

## What you will have at the end
Anchors `#elementary`, `#high`, `#courses`, `#day` (promised), the course table built from `course_levels × course_subjects → course_cells`, the timetable, and the partial states.

## What this builds on
Tickets 00–03, 05 (`EmptyNote`); backend 13, 15.

## Key concepts
**Table from cells.** Columns = non-archived levels by `sortOrder`; rows = non-archived subjects; each cell looked up by `(subject, level)`, blank when missing. The table is responsive: at ≤ 960px it becomes stacked blocks per subject (design spec §3.10).

**Sections from page sections:** `academics.head`, `.elementary`, `.high` (heading, subheading, body, caption, image, group items, note), `.courses`, `.day` (note for chapel/late arrival).

## Affected files
`src/pages/AcademicsPage/*`; subcomponents `DivisionSection/`, `CourseTable/`, `Timetable/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.3, §3.10
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.5, §13.1
- `sunland-design-pdfs/01_public-site/05_academics.pdf`
