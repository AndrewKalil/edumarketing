# Sunland site 09 — Technical implementation

## Services
`academics` (levels, subjects, cells, schedules, slots).

## Rules
- Build the grid with `buildCourseGrid` from `packages/domain`; check its signature
- `CourseTable` renders `<table>` with column and row headers; at 960px and below each subject becomes a definition list
- One `DivisionSection` component for elementary and high school, fed from copy constants
- One `Timetable` per schedule, slots ordered by `sortOrder`

## As built
- Division copy is fixed. Senior mistress and lead teacher names come from the published staff list (division plus role); a grade group finds its lead by the grade text in their title, and shows the label alone when nobody matches.
- The high school section has no photo: the design uses a portrait of a student whose consent is not confirmed.
- The course table has subjects as row headers and levels as columns; at 960px and below it becomes one block per subject. Cells are shown as written.
- `buildCourseGrid` is now generic so the public rows (no `archivedAt`) can use it.
- Schedules with no times are left out.
