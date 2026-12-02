# Sunland site 09 — Technical implementation

## Services
`academics` (levels, subjects, cells, schedules, slots).

## Rules
- Build the grid with `buildCourseGrid` from `packages/domain`; check its signature
- `CourseTable` renders `<table>` with column and row headers; at 960px and below each subject becomes a definition list
- One `DivisionSection` component for elementary and high school, fed from copy constants
- One `Timetable` per schedule, slots ordered by `sortOrder`
