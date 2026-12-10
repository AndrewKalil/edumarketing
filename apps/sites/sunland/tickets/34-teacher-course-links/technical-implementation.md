# Technical implementation

- `services/personCourses/`: `getPersonCourses()` reading `public_api.person_courses` by school slug; types from domain; root barrel.
- `TeachersPage.utils.ts` / hooks: load `getPeople()`, `getCourses()` and `getPersonCourses()` together; `TeachersPage.hooks.ts` returns teachers with `courses` from `getCoursesOfPerson`. Loader and page query use the same combined function.
- `TeacherCard/TeacherCard.tsx`: new `TeacherCourses` sibling folder renders the list as `Link`s via `generatePath(AppRoute.CourseDetail, { slug })`. Copy label in `constants/copy/teachers.ts` ("Teaches").
- SCSS modules with `@apply`, tokens only.

```
npx eslint --fix <each file>
pnpm --filter sunland typecheck
pnpm --filter sunland build
```
