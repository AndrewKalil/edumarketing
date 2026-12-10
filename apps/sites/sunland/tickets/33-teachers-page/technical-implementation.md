# Technical implementation

- `services/people`: add `bioMd` to the `Person` type.
- `constants/routes.ts`: `Teachers = "/about/teachers"`. `routes.tsx`: `TeachersPage` with a loader using `getPeople()`; add to `getPrerenderPaths`. `constants/navigation.ts`: "Teachers" under About.
- `src/pages/TeachersPage/`: `TeachersPage.tsx` (PageHead + grid), `TeachersPage.utils.ts` (`getTeachers(people)`: role Teacher or Lead teacher, sorted by `sortOrder` then name), `TeacherCard/` (circle `Photo` with `StaffInitials` fallback, `getPersonDisplayName`, bio through the site's existing Markdown component, hidden when empty), `index.ts`. If `StaffInitials` is private to About, move it to `~components` first (one component per file).
- Fixed copy in `constants/copy/teachers.ts` (heading, lede, empty state, "Meet our teachers"). No school names.
- `LeadershipSection`: link below the list to `AppRoute.Teachers`.
- SCSS modules with `@apply`, `var(--color-*)` tokens only.

```
npx eslint --fix <each file>
pnpm --filter sunland typecheck
pnpm --filter sunland build   # pre-render includes /about/teachers
```
