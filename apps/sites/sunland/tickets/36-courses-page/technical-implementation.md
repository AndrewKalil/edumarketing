# Technical implementation

## Move (git mv, then fix imports)
```
pages/AcademicsPage/CoursesSection  -> pages/CoursesPage/CoursesSection
pages/AcademicsPage/CourseFilters   -> pages/CoursesPage/CourseFilters
pages/AcademicsPage/CourseList      -> pages/CoursesPage/CourseList
```
`CourseCatalog`, `CourseGroup`, `CourseRowData` types move from `AcademicsPage.types.ts` to `pages/CoursesPage/CoursesPage.types.ts`; `AcademicsData`/`AcademicsView` lose `categories`, `courses`, `courseGrades` after site 37 (until then keep them so Academics still compiles).

## New page
```
pages/CoursesPage/
  CoursesPage.tsx          # PageHead + <CoursesSection catalog={...} />
  CoursesPage.hooks.ts     # loadCoursesPage, useCoursesPage (usePageData + createPageLoader)
  CoursesPage.utils.ts     # getCoursesPageData (Promise.all of the five services), getCoursesView
  CoursesPage.constants.ts # COURSES_QUERY_KEY = ["page", "courses"]
  CoursesPage.types.ts
  index.ts                 # export * from "./CoursesPage"; export { loadCoursesPage } ...
```
`getCoursesView(data)` returns `{ catalog }` using `getVisibleGrades` and the same sorts as the old `getAcademicsView`. `CoursesSection` is the same component; its `band` prop becomes `Band.White` (first section under the head) and `isAfterHead` is passed to `Section`.
Export `CoursesPage`, `loadCoursesPage` from `pages/index.ts`.

## Constants and routes
- `constants/routes.ts`: `Courses = "/academics/courses"` (add before `CourseDetail`).
- `constants/academics.ts`: remove `AcademicsSectionId.Courses`.
- `routes.tsx`: `{ path: AppRoute.Courses, element: <CoursesPage />, loader: loadCoursesPage, handle: { title: "Courses" } }`; add to `FIXED_PATHS`.
- `constants/navigation.ts`: `{ label: "Courses", to: AppRoute.Courses }`.
- `constants/copy/academics.ts`: add `COURSES_PAGE_COPY = { title, lede }`; `COURSES_COPY.heading` is removed if unused (the page h1 is now in `PageHead`; the section keeps an `h2` only if the design needs one, otherwise drop it); add `COURSE_PAGE_COPY.allInCategory: (category: string) => "All " + category + " courses"`.

## Badge
`components/CategoryBadge/CategoryBadge.tsx`
```ts
export interface CategoryBadgeProps { icon: string | null; colour: string | null; size?: CategoryBadgeSize }
```
Resolves with `resolveCategoryStyle` from `@edumarketing/domain`, renders the icon from `constants/categoryIcons.tsx` (`Record<CategoryIconName, LucideIcon>`, imported icon by icon, never `icons`), on `var(--category-<key>-bg)` with stroke `var(--category-<key>-fg)`. Decorative: `aria-hidden`, the name beside it carries the meaning.
Tokens `--category-<key>-bg/-fg` for the 12 colours go in `styles/semantic.scss` (same values as admin 103; Brand and Accent derive from `--color-primary` / `--color-accent`). The site has no dark mode.
`PublicCourseCategory` (`services/academics/academics.types.ts`) gains `icon: string | null`, `colour: string | null`; the service maps them from the view.

## Rewiring (exact places)
- `GradeRow.tsx`: `to={{ pathname: AppRoute.Courses, search: "?" + AcademicsSearchParam.Grade + "=" + id }}`; drop the `AcademicsSectionId` import.
- `CoursePage.tsx` `parents`: `{ label: COURSE_PAGE_COPY.backToCourses, to: { pathname: AppRoute.Courses, search: gradeSearch } }`. `gradeSearch` comes from `useCoursePage` (reads `?grade=` after hydration; empty before). If `PageHead.parents[].to` is a string type, widen it to `To`.
- `CourseDetails`: new props `category: { id, name, icon, colour } | null`; render badge + `Link` to `{ pathname: AppRoute.Courses, search: "?" + AcademicsSearchParam.Subject + "=" + id }`.
- `MoreInCategory`: add the link under the list.
- `utils/topDivisions/topDivisions.constants.ts` needs no edit (it reads the enum).

## Commands
```
npx eslint --fix <each edited file>
pnpm --filter sunland typecheck
pnpm --filter sunland build
```
Check `dist/academics/courses/index.html` exists, contains the list, and `dist/academics/index.html` has no `id="courses"`.
