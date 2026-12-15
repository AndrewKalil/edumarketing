# Technical implementation (paths under `apps/sites/sunland/src/`)

- `services/school/school.types.ts`: add `hasHandbooks: boolean` to `School`.
- `services/school/school.ts`: fetch `getDocuments()` with the other queries; `hasHandbooks = documents.some(({ type }) => type === DocumentType.Handbook)`.
- `constants/navigation.types.ts`: add `hasHandbooks` to `NavigationGroupsParams`.
- `constants/navigation.ts`: after Forms add `...(hasHandbooks ? [{ label: "Handbooks", to: `${AppRoute.Resources}#${DocumentType.Handbook}` }] : [])`.
- `components/NavMenu/NavMenu.hooks.ts`: read `hasHandbooks` from `useSchool()`, pass it, add to deps.

```
npx eslint --fix <each changed file>
pnpm --filter sunland typecheck
```
