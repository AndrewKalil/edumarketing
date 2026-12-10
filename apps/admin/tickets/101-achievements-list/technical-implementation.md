# Technical implementation

## Services — `apps/admin/src/services/achievements/`
- `achievements.ts`, `achievements.types.ts`, `achievements.constants.ts` (`ACHIEVEMENTS_TABLE`, query keys), `index.ts`; add to `services/index.ts`. Copy the shape of `services/honours/` (list with draft overlay, `record_change()` create/update/archive/reorder).
- Add `achievements` to `services/activity/activity.constants.ts` the way `honours` appears there.

## Routes and menu
- `constants/routes.ts`: `AcademicsSection.Achievements = "achievements"` and the route under `/academics`.
- `AcademicsPage.constants.ts`: add `{ section: AcademicsSection.Achievements, label: "Achievements", icon: Trophy, sectionKey: SectionKey.Academics }` after Courses.
- `constants/navigation.ts` and `Breadcrumb.hooks.ts`: add the leaf label if sections are listed there.

## Page — `apps/admin/src/pages/AcademicsPage/AchievementsSection/`
```
AchievementsSection.tsx / .hooks.ts / .types.ts / .constants.ts / .utils.ts / index.ts
AchievementYearGroup/   # one year: heading + SortableList (from HonourYearGroup)
AchievementRow/         # thumbnail, title, excerpt, tags, archive icon button
AchievementsEmptyState/
```
- `AchievementsSection.hooks.ts`: query, search text (`useDebounce`), archived chip, `groupByYearLabel` from `@edumarketing/domain`, reorder and archive handlers (`on[Action]Handler` with `useCallback`), `useSetPageTitle`, `useSetTopBarActions` for the plus button, `useSetTitleBadge` for the count.
- Reorder rewrites `sort_order` for the rows of that year only.
- Copy strings in `AchievementsSection.constants.ts`.

```
npx eslint --fix <each file>
pnpm --filter admin typecheck
```
Check at 390px before closing.
