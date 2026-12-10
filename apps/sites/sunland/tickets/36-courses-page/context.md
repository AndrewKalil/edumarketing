# Site 36 — Courses page

## Parent
`tickets/72-courses-page/context.md`

## Why
The course catalogue (grade and subject filters plus the list) gets its own page so it can grow, and the Academics menu gains a Courses entry. Everything that pointed at the old in-page section must move with it.

## End state
- New route `/academics/courses` (`AppRoute.Courses`), pre-rendered, title "Courses". `/academics/courses/:slug` is unchanged (`AppRoute.CourseDetail`); the two do not clash.
- `PageHead`: breadcrumb "Home / Academics / Courses" (Academics links to `/academics`), h1 "Courses", lede "Every course we teach, by subject area. Choose a grade to see what is taught in it." (UI copy, no school facts).
- Body: the existing filter column and course list moved as they are, in one `Section` (`ui.split48`). `?grade=` and `?subject=` keep working and keep being applied only after hydration.
- Category badge (icon on colour tint) before each category heading in `CourseList`, and before each entry in the wide subject filter list. Null icon/colour show the defaults.
- Empty state unchanged ("Course list being updated").

### Dependents rewired
- **Grade row** (`pages/AcademicsPage/GradeRow/GradeRow.tsx`): "Courses for Grade N" links to `{ pathname: AppRoute.Courses, search: ?grade=ID }`. No hash: the page starts at the top where the filters are.
- **Menu** (`constants/navigation.ts`): the Academics group's "Courses" link goes to `AppRoute.Courses`. The group's `paths` stays `[AppRoute.Academics]`; `NavMenu` uses `startsWith`, so Academics stays highlighted on `/academics/courses` and on course pages. Desktop and mobile menus both read the same list.
- **Course page** (`pages/CoursePage/CoursePage.tsx`): the breadcrumb parent "Courses" goes to `AppRoute.Courses` and carries `?grade=` when the visitor arrived with one.
- **Course page subject area**: the "Subject area" value is the badge plus a link to `/academics/courses?subject=<categoryId>`.
- **More in <category>** (`MoreInCategory`): adds a link "All <category> courses" to the filtered list.
- **`AcademicsSectionId`**: `Courses` removed (only `Day` stays). `RESERVED_ANCHORS` follows, so a division named "Courses" may now use the anchor `courses` on Academics.
- **Loaders and keys**: Courses page has its own loader and `COURSES_QUERY_KEY` and fetches divisions, grades, categories, courses and course grades (grades go through `getVisibleGrades`). `getAcademicsPageData` stops fetching course grades (site 37 trims the rest). The course filters hooks and utils move with the section.
- **Pre-render**: `routes.tsx` `FIXED_PATHS` gains `AppRoute.Courses`.
- Checked and unchanged: teacher cards link to course detail pages; Resources book lists read their own data; the footer links only to `/academics`.

## Out of scope
New filters (search, text); changing the course list row design.

## Builds on
`pages/AcademicsPage/{CoursesSection,CourseFilters,CourseList,GradeRow}`, `pages/CoursePage`, `constants/{routes,navigation,academics}.ts`, `constants/copy/academics.ts`, `routes.tsx`, `utils/topDivisions`. Needs backend 66 and domain 31. Ship together with site 37.
