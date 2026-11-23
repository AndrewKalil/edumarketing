# Admin ticket 52 — Uniform option tiles

## Parent

`tickets/40-uniforms-ux-polish`

## Why

Seen in the browser: tiles are 3:5 posters about 195 px wide and 330 px tall, so one group needs a full screen. Captions truncate to one line ("White polo with g...", "Plaid tunic with traditi...") and so do descriptions, so staff cannot tell two similar options apart. A missing description (required for screen readers) shows only as grey text "No description yet", the same weight as a good one, so it is easy to miss. The "Add option" tile is as big as a photo.

## End state

- Tiles keep the 3:5 poster ratio (families see posters) but the grid is 6 per row from 1280 px, 4 per row from 640 px, 2 below. A poster is about 130 px wide on desktop.
- Caption wraps to two lines (`line-clamp-2`) with the full text in `title`. The description line is removed from the tile.
- A tile with a photo but no description (and not decorative) shows a warning badge "Add description" on the poster's bottom edge, using warning tokens. A tile with no photo keeps the existing warning border and "Add photo". Nothing else changes on the tile.
- Grip and remove stay hover/focus-only on desktop; below 1024 px (no hover) they are always visible.
- "Add option" is one tile the same size as a poster, dashed border, plus icon and label. It always ends the grid.
- The topbar badge becomes "N options need a photo or description" (singular: "1 option needs a photo or description") and counts options with either problem. `UNIFORMS_PAGE_COPY.needPhoto` is renamed `needAttention`.
- A new hook `useUniformOptionIssues(options)` reads the media of a group's options with `useQueries` on the same `MEDIA_QUERY_KEYS.byId` keys the tiles use (shared cache, no extra requests) and returns `{ missingPhotoCount, missingDescriptionCount, imageUrls }`. Ticket 51's collapsed row and the topbar badge use it.

## Builds on

- `apps/admin/tickets/22-uniforms`

## References

- `apps/admin/src/pages/UniformsPage/{UniformOptionTile,UniformOptionGrid,UniformsPage.hooks.ts,UniformsPage.constants.ts}`
- `apps/admin/src/services/media/` (`getMediaById`, `MEDIA_QUERY_KEYS`)
