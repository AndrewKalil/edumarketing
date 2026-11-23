# Admin ticket 52 — Technical implementation

## Files (all under `apps/admin/src/pages/UniformsPage/`)

| File | Change |
|---|---|
| `UniformOptionGrid/UniformOptionGrid.tsx` | grid classes `grid-cols-2 sm:grid-cols-4 xl:grid-cols-6`; add-option tile keeps the 3:5 ratio |
| `UniformOptionTile/UniformOptionTile.tsx` | caption `line-clamp-2`; remove description line; "Add description" badge; grip and remove always visible below `lg` |
| `UniformOptionTile/UniformOptionTile.hooks.ts` | return `hasMissingDescription` (`imageMediaId !== null && !isDecorative && !altText`) |
| `UniformsPage.constants.ts` | `UNIFORM_OPTION_COPY.addDescription = "Add description"`; rename `needPhoto` to `needAttention`; drop `noDescription` |
| `UniformsPage.hooks.ts` | new `useUniformOptionIssues`; page badge uses it |
| `UniformsPage.types.ts` | `UniformOptionIssues` interface |
| `UniformsPage.utils.ts` | `countOptionIssues(options, mediaById)` pure helper |

## Notes

- `useQueries` with `queryKey: MEDIA_QUERY_KEYS.byId(id)`, `enabled` only for options that have a photo. Same keys as the tile hook, so no extra requests.
- `getMediaPublicUrl(bucket, path)` is already used by the tile; reuse it for `imageUrls`.
- No new transitions. Keep the existing `transition-opacity` on grip and remove as is.
- Badge colours use the warning tokens already used by the tile. No hex.

## Commands

`pnpm -r typecheck` and `npx eslint --fix <each changed file>` (zero warnings).
