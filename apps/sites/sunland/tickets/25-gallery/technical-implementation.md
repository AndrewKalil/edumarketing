# Technical implementation

Site rules: data only through `~services`; fixed copy for labels ("View gallery", "All") lives in `src/constants/copy/`; colours only from theme tokens; no hex literals; no animations beyond what the design allows.

## Service (`apps/sites/sunland/src/services/gallery/`)
- `gallery.ts`: `getGalleryPhotos()` and `getGalleryCategories()` read `public_api.gallery_photos` / `gallery_categories` (as the other site services do), camelized, sorted by `sort_order` then `taken_on` desc.
- `gallery.constants.ts`, `gallery.types.ts` (re-use `GalleryPhotoSource` from `packages/domain`), `index.ts`, and export from `~services`.
- Load both lists at pre-render and pass through the same data loader used by Home and About.

## Home mosaic
- `PhotoMosaic.tsx`: props become `{ band, photos }`. Compute the five with `pickMosaicPhotos` (domain). Keep the layout (12 columns: 7 + 5 wide, then three squares of 4; one column under `narrow`) and `Photo`. Caption renders `<b>{title}</b> {caption}`; a photo with no title shows only the caption; with neither, no caption block.
- Photos use `getImageUrl` / `getImageSrcSet`, `image_position` as object-position, and `image_alt`.
- With fewer than five photos: the grid shows what exists; the layout classes for the missing slots are dropped (1 photo = one wide tile; 2 = the wide row; 3 = wide row + one square; 4 = wide row + two squares). Put this mapping in `PhotoMosaic.utils.ts`.
- `HomePage.tsx`: render the section only when `photos.length > 0`.
- `PhotoMosaic.constants.ts`: remove `LARGE_PHOTO_COUNT` only if it becomes unused; otherwise keep.
- Add `MosaicGalleryLink/` (sibling folder): a link button "View gallery" to the gallery route. Label from `src/constants/copy/home.ts`.
- `home.ts`: delete the five photo items from `MOSAIC_COPY`; keep the section heading copy.
- Delete the five jpgs from `public/images/home/` only after the seed has them uploaded to local storage (the seed assets are local, `backend/seed-assets/`, gitignored).

## Gallery page (`apps/sites/sunland/src/pages/GalleryPage/`)
Sibling folders with `index.ts`:
- `GalleryPage.tsx` — header band (title and intro from copy), chips, grid, lightbox. `useDocumentTitle`/head metadata as other pages do.
- `GalleryFilters/` — category chips. State in `?category=<id>` so a filtered view is linkable; "All" first. Chips show only categories that have at least one visible photo.
- `GalleryGrid/` and `GalleryTile/` — uniform grid (not masonry, to keep reading order stable for keyboard users) using `Photo` with the `width`/`height` for aspect ratio, `loading="lazy"` except the first row.
- `GalleryLightbox/` — dialog (`role="dialog"`, `aria-modal`, focus trap, Esc closes, arrow keys go prev/next, focus returns to the tile). Shows the large image, title, caption and "n of N". Honour `prefers-reduced-motion`. No transitions.
- `GalleryEmptyState/` — short text when there are no photos or the filter has none.
- `GalleryPage.hooks.ts` (category from URL, lightbox index), `.types.ts`, `.constants.ts`, `.utils.ts` (filter, neighbour index).
- Route `/gallery` in the router and the pre-render route list; add to sitemap if the site has one. Nav: no new top-level item (reached from Home); add the page to the footer link list only if the design PDFs show it.

## Seed (local, `backend/seed-assets/`)
- Upload the five current images as `media` rows (alt text from the existing `alt` values in `MOSAIC_COPY`) and insert five `gallery_photos`: evergreen (`school_year_id` null), `home_sort_order` 0..4, titles and captions from the existing copy (track, science, volleyball, beach, playground). Do not invent text; anything in `[square brackets]` in the old copy stays a placeholder.
- Add two categories only if the seed already names categories elsewhere; otherwise none (photos uncategorised).

## Checks
`pnpm --filter sunland typecheck`, `lint`, `build`; inspect the pre-rendered `/` and `/gallery` HTML.

## Built differently (during build)
- Layout for a short list: 1 = one full-width wide tile; 2 = 7 + 5 wide; 3 = three squares of 4; 4 = four wide tiles of 6 (two rows). Chosen so no row ends with an empty slot. Lives in `PhotoMosaic.constants.ts` (`MOSAIC_LAYOUTS`).
- `PhotoCaption` is a shared component in `src/components/` (used by the mosaic and the lightbox) instead of a mosaic-only caption.
- The lightbox is a native modal `<dialog>` (Esc, Tab trap and focus return come from the browser).
- No `GalleryEmptyState/` folder: `EmptyNote` already does the job.
- Only `track.jpg` and `playground.jpg` were deleted from `public/images/home/`; `beach`, `science` and `volleyball` are still used by About, Academics and Athletics.
- Seed: `backend/seed-assets/gallery/` (`gallery.sql`, `gallery-files.json`, five jpgs), listed in `backend/supabase/config.toml` and `upload-seed-files.mjs`. Seed assets are gitignored. Not loaded on the dev DB yet, because it already holds five admin test photos (pin conflict); loads on the next `pnpm db:reset` + `pnpm seed:files`.
