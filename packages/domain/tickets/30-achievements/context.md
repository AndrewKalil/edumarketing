# Domain 30 — Achievements

## Parent
`tickets/71-achievements/context.md`

## Why
The admin and the site both group achievements by year and the site merges them with honours. The rules live once in `packages/domain` so both agree.

## End state
- `Achievement` type (camelCase row shape) and `AchievementFeedItem` (`id`, `kind` = `Academic` or `Athletics`, `yearLabel`, `title`, `description`, image fields, `isFeatured`).
- `ACHIEVEMENTS_FEATURED_MAX = 3`, mirrored with backend 64.
- `getYearLabelStart(label)`: the first four-digit number in the label, or `null`.
- `groupByYearLabel(items)`: groups by exact label (trimmed, en dash and hyphen treated alike for grouping), keeps the order items arrive in inside a group, orders groups newest first by `getYearLabelStart`, labels with no year go last in first-seen order.
- `mergeAchievementFeed(achievements, honours)`: maps both lists to `AchievementFeedItem`, academic first within a year.
- `pickFeatured(achievements)`: featured and with a photo, at most 3, in list order.

## Builds on
`packages/domain/src/athletics/` (honours types and utils), `packages/domain/src/gallery/` for layout of a module.
