# Ticket 06 — Technical implementation

`buildCourseGrid({ levels, subjects, cells })` in `AcademicsPage.utils.ts` returns `{ columns: Level[]; rows: { subject; cells: (string | null)[] }[] }`; pure, tested. The `CourseTable` component receives the grid and renders `<table>` with `<th scope="col">` / `<th scope="row">`; mobile variant renders each subject as a definition list.

Division sections share one `DivisionSection` component (elementary and high differ only by data), with the second one optionally showing `noteMd`.

## Tests
Grid with a missing cell → blank; archived level excluded; no levels → Empty note; timetable rows in order; mobile layout switch (matchMedia mocked); axe (table semantics).
