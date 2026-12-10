# Technical implementation

## Service — `apps/sites/sunland/src/services/achievements/`
`achievements.ts` (`getAchievements`, reads `public_api.achievements` for the school, ordered by `sort_order`), `.types.ts`, `.constants.ts`, `index.ts`; add to `services/index.ts`. Model on `services/athletics/`. Honours come from the existing athletics service (do not duplicate the fetch; call both in the page loader).

## Page — `apps/sites/sunland/src/pages/AchievementsPage/`
```
AchievementsPage.tsx / .hooks.ts / .types.ts / .constants.ts / .utils.ts / index.ts
HighlightsSection/
  HighlightCard/
LedgerSection/
  LedgerFilters/       # chips
  LedgerYear/          # one year group
```
- `AchievementsPage.hooks.ts`: loads both lists, builds the feed with `mergeAchievementFeed`, holds the active filter (`AchievementFilter` enum: All, Academic, Athletics), exposes `onFilterHandler`.
- Styles in sibling `.module.scss` files with `@apply` Tailwind tokens; reuse `ui.*` classes and copy the row look from `HonoursSection.module.scss`. Dark-mode not needed on the site.
- Copy in `src/constants/copy/achievements.ts`.

## Wiring
- `constants/routes.ts`: `AppRoute.Achievements = "/achievements"`.
- `routes.tsx`: add the route; add it to the pre-render list so `entry-server.tsx` renders it.
- `NavMenu` and `MobileMenu` constants: add the item after Athletics.
- `AthleticsPage/HonoursSection`: add the "See all achievements" link after the closing line.

```
npx eslint --fix <each file>
pnpm --filter sunland typecheck
pnpm --filter sunland build
```
Check the built page at 1280px and 390px.
