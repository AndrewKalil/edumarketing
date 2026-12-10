# Technical implementation

```
packages/domain/src/achievements/
  achievements.ts            # groupByYearLabel, mergeAchievementFeed, pickFeatured
  achievements.types.ts      # Achievement, AchievementFeedItem, AchievementKind enum
  achievements.constants.ts  # ACHIEVEMENTS_FEATURED_MAX, YEAR_LABEL_START_PATTERN
  achievements.utils.ts      # getYearLabelStart, normaliseYearLabel
  index.ts
```
- `AchievementKind` is an enum (`Academic = "academic"`, `Athletics = "athletics"`).
- Add `export * from "./achievements"` to `packages/domain/src/index.ts`.
- Pure functions only; no dependency on either app.
- The backend limit and `ACHIEVEMENTS_FEATURED_MAX` must match (a test would assert it; tests are paused, so keep the comment `// Mirrors the featured_max trigger in backend ticket 64`).

```
pnpm --filter @edumarketing/domain typecheck
pnpm -r typecheck
```
