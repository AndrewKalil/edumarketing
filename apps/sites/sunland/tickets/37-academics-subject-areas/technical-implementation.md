# Technical implementation

## Files
```
pages/AcademicsPage/SubjectAreasSection/
  SubjectAreasSection.tsx        # Section, heading, lede, link, grid of tiles
  SubjectAreasSection.module.scss
  SubjectAreasSection.types.ts
  index.ts
pages/AcademicsPage/SubjectTile/  # one tile (one component per file)
  SubjectTile.tsx  SubjectTile.module.scss  SubjectTile.types.ts  index.ts
pages/AcademicsPage/AcademicsPage.hooks.ts   # add useLegacyCoursesRedirect (call in AcademicsPage)
```
Delete `CoursesSection` leftovers from `AcademicsPage` (moved in site 36). Remove `categories`, `courses`, `courseGrades` filters/catalog from `AcademicsView`; add `subjectAreas`.

## Data
`getAcademicsPageData`: `Promise.all([getDivisions(), getGrades(), getCourseCategories(), getCourses(), getSchedules(), getSlots()])` (no `getCourseGrades`).
`AcademicsData` keeps `categories` and `courses`; drops `courseGrades`.
`AcademicsView`: replace `catalog` with `subjectAreas: SubjectArea[]` and keep `coursesBand`.
```ts
export interface SubjectArea {
  category: PublicCourseCategory;
  courseCount: number;
  to: To;   // { pathname: AppRoute.Courses, search: "?subject=" + id }
}
```
`getSubjectAreas(data)` in `AcademicsPage.utils.ts`: categories sorted by `sortOrder`, count visible courses per `categoryId`, drop zero counts.

## Copy
`constants/copy/academics.ts`: `SUBJECT_AREAS_COPY = { heading: "Courses", lede: "We teach courses across these subject areas.", seeAll: "See all courses", courseCount: (count: number) => count === 1 ? "1 course" : count + " courses" }`.

## Legacy redirect
```ts
// AcademicsPage.hooks.ts
export const useLegacyCoursesRedirect = () => {
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (hash === LEGACY_COURSES_HASH) navigate({ pathname: AppRoute.Courses, search }, { replace: true });
  }, [hash, search, navigate]);
};
```
`LEGACY_COURSES_HASH = "#courses"` in `AcademicsPage.constants.ts`. `useEffect` runs only after hydration, so the pre-rendered HTML is unaffected.

## Commands
```
npx eslint --fix <each edited file>
pnpm --filter sunland typecheck
pnpm --filter sunland build
```
