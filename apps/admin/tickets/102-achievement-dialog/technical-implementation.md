# Technical implementation

## `apps/admin/src/pages/AcademicsPage/AchievementsSection/AchievementDialog/`
```
AchievementDialog.tsx / .hooks.ts / .types.ts / .constants.ts / .utils.ts / index.ts
YearLabelField/     # text input + suggestion chips (one component per file)
```
- `AchievementDialog.hooks.ts`: `useFormik` with `enableReinitialize`, `useAutosaveField` per field, create-on-first-complete (title and year), featured count from the list query.
- `YearLabelField`: props `value`, `suggestions`, `error`, `onChange`; chip click fires a `createChangeEvent`. Suggestions come from `getYearLabelSuggestions` in `AchievementDialog.utils.ts` (current year label first, then used labels, de-duplicated by normalised label, newest first via `getYearLabelStart`).
- Featured switch disabled when `featuredCount >= ACHIEVEMENTS_FEATURED_MAX` and the row is not featured. The DB cap (backend 64) stays the real rule; the UI only mirrors it.
- Copy strings in `AchievementDialog.constants.ts`. Use `@kalortech/shared-components` `Input`, `Switch`, `FormControlLabel`; antd `Modal` with `destroyOnHidden`.
- Wire the plus button and row click in `AchievementsSection.hooks.ts` (admin 101) to open it with `useDisclosure`.

```
npx eslint --fix <each file>
pnpm --filter admin typecheck
```
