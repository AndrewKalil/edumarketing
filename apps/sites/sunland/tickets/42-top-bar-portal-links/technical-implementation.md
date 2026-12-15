# Technical implementation (paths under `apps/sites/sunland/src/`)

- `services/school/school.types.ts`: add `parentPortalUrl: string | null` and `teacherPortalUrl: string | null` to `School`. The service already camelizes the whole row; check no column list needs the two names.
- `constants/copy/shell.ts`: add `PORTAL_LINKS_COPY = { parent: "Parent Portal", teacher: "Teacher Portal" }` (file may not be UTF-8: append with a byte-safe command if so).
- `components/TopBar/TopBar.tsx`: read both urls from `useSchool()`; render each as `<a href target="_blank" rel="noopener noreferrer">` after "Parent resources" and before the phone, only when set.
- `components/TopBar/TopBar.module.scss`: below `narrow`, hide the non-portal items when a portal link is set. Use a modifier class (`hasPortals`) on the nav; the hide rule uses `@apply` tokens only.
- No hex values; no new top bar component.

```
npx eslint --fix <each changed file>
pnpm --filter sunland typecheck
```
