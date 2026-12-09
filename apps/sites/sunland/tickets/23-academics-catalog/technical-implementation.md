# Technical implementation

## Services: `src/services/academics/`
- `academics.constants.ts`: add `DIVISIONS_VIEW = "divisions"`, `GRADES_VIEW = "grades"`, `COURSE_CATEGORIES_VIEW = "course_categories"`, `COURSES_VIEW = "courses"`, `COURSE_GRADES_VIEW = "course_grades"` (public_api schema, as the other views). Remove the grid views and their getters.
- `academics.types.ts`: `PublicDivision`, `PublicGrade`, `PublicCourseCategory`, `PublicCourse`, `PublicCourseGrade` (camelCase of backend 52's view columns). No URL field: the course page builds the curriculum link at render with `getDocumentUrl(curriculumPath)`, as every other document link on the site does.
- `academics.ts`: `getDivisions`, `getGrades`, `getCourseCategories`, `getCourses`, `getCourseGrades`, `getCourseBySlug(slug)` (course + its grades + category).

## Academics page: `src/pages/AcademicsPage/`
- `AcademicsPage.hooks.ts` / loader: load divisions, grades, categories, courses, course grades, timetables.
- `AcademicsPage.utils.ts`: `getAcademicsSections(divisions, grades)` → `[{ division, leaderLine, columns: [{ division, leaderLine, grades }] }]` using `buildDivisionTree`; `getLeaderLine` uses `getPersonTitle`-style wording from the view's `leader_title`, `leader_honorific`, `leader_full_name` ("Led by Senior master Mrs. A. Name." — follow `getPersonDisplayName`).
- Replace `AcademicsPage.division.utils.ts` and the enum-based `DivisionSection` props with the data-driven section. Delete `HIGH_COPY`, `ELEMENTARY_COPY` (copy now comes from division descriptions), keep `ACADEMICS_COPY` (page head) and rename `ELEMENTARY_PHOTO` → `ACADEMICS_PHOTO`.
- Section ids: `slugify(division.name)` with a collision suffix, never `courses` or `day` (move `apps/admin/src/utils/slugify.ts` into `packages/domain/src/text` and point the admin at it; the site has no slug helper). `AcademicsSectionId.Courses` and `.Day` stay fixed. The nav and the page share one site util (`utils/topDivisions/`: `getTopDivisions`, `getDivisionAnchors`) so their anchors always match. "High school" becomes `#high-school` (was `#high`).
- `DivisionSection/`: `GradeList/` (ruled rows; `ui.rows` style), `GradeRow/` (thumb 72px square when `imagePath`, title, description, more-link to `?grade=<id>#courses` built with `generatePath`-style helper).
- `CoursesSection/`: replace the grid table with `CourseFilters/` (grade select 48px, 2px corners; subject list with 3px gold left bar on the active item, `aria-current`) and `CourseList/` (h3 per category with a primary top rule; rows with name, `getGradeRangeLabel`, "Details" more-link to `/academics/courses/<slug>`). Grade comes from `?grade=<grade id>`, subject area from `?subject=<category id>` (`useSearchParams`); setting either replaces the params (`replace`, `preventScrollReset`). The subject list starts with "All subject areas". Hide categories with no visible course after filtering; empty state: existing `EmptyNote` with "No courses for <grade> yet." (add to `COURSES_COPY`; drop `note`, `subject`, `empty`, `emptyLabel`).
- Remove `CourseTable/`.

## Course page: `src/pages/CoursePage/`
```
CoursePage/
  CoursePage.tsx
  CoursePage.hooks.ts        # loader data, selected grade from ?grade
  CoursePage.utils.ts        # tabs, shared check via hasSharedMaterials
  CoursePage.constants.ts
  CourseDetails/             # dl: Subject area, Taught in
  CourseMaterials/           # tabs + curriculum link + book rows
  MoreInCategory/
  index.ts
```
- Route `AppRoute.CourseDetail = "/academics/courses/:slug"` in `constants/routes.ts`; register in `routes.tsx` with `loadCourseDetail`; add to the prerender path list next to announcements: `courses.map(({ slug }) => generatePath(AppRoute.CourseDetail, { slug }))`. Unknown slug → existing not-found page.
- Tabs: `role="tablist"`, buttons `role="tab"`, `aria-selected`, arrow keys move between tabs; selected = 3px `var(--color-accent)` bottom border, primary text 700. Changing tab updates `?grade` with `replace`.
- `splitBookList` for rows. Curriculum link: download icon + "<name> (PDF)" (use mime type for the label), `.more` gold underline style.
- Photo: square-cornered 3:2 on `var(--color-tint-1)`, only when present.
- Copy in `src/constants/copy/academics.ts` under `COURSE_PAGE_COPY`: "Subject area", "Taught in", "Books and curriculum", "No books listed for {grade} yet.", "More in {category}", "Courses".

## Navigation: `src/constants/navigation.ts`
The Academics children come from data. The shell reads the school through the root route's loader (`getSchool`) and `useSchool()`. `getSchool` also reads `public_api.divisions` (id, parent_id, name, sort_order) into `School.divisions`; `useNavigationGroups` passes `getTopDivisions` + `getDivisionAnchors` output to `getNavigationGroups`, which builds `[...divisionItems, Courses, The school day]`. With no divisions only Courses and The school day remain.

## Seed (local only)
Inserted by hand into the local database (nothing committed): give Sunland's backfilled High school and Elementary the current `HIGH_COPY.body` / `ELEMENTARY_COPY.body` as descriptions, and add Junior high (Grades 7 to 9) and Senior high (Grades 10 to 12) under High school with `[placeholder]` grade descriptions, so the page can be checked. Never put invented facts in data that ships.

## Checks
`pnpm --filter sunland typecheck`, lint with zero warnings, build + prerender, check at 390px and 1280px.
