# Technical implementation

Follow the global rules: one component per file, sibling subcomponent folders, `on[Action]Handler` + `useCallback`, shared-components first, `~services` only, no hex literals. Run `npx eslint --fix <file>` after each edit.

## Wiring
- `apps/admin/src/constants/navigation.ts`: `NAVIGATION_ITEM_META` entry for `gallery`: path `/gallery`, lucide `Images`.
- `apps/admin/src/routes/AppRoutes/AppRoutes.tsx`: route to `GalleryPage` (lazy like the others).
- `apps/admin/src/services/memberships/memberships.constants.ts`: `SECTION_LABELS[SectionKey.Gallery] = "Gallery"`.
- `apps/admin/src/services/activity/activity.constants.ts`: add `gallery_photos` (title column `title`) and `gallery_categories` (`name`) to `ACTIVITY_TITLE_COLUMNS`.

## Built differently from this plan (2026-12-09)
- Draft writes use the existing `useAutosaveRow` (create/archive/delete) and `useAutosaveList` (`commitAll` for pins, `reorder` for categories). No `createGalleryPhoto`-style service writers.
- Hooks `useGalleryPhotos` / `useGalleryCategories` wrap `useOverlayTable`; the services only hold the two read functions.
- `uploadResizedImage` lives in `hooks/useImageUpload/uploadResizedImage.ts`; `useImageUpload` calls it. The duplicate `StorageFullError` was removed (the one in `~services` is used). `IMAGE_MAX_BYTES` (5 MB) was added and is checked by bulk upload only.
- "Shown on home" is a vertical drag list (`SortableList` is vertical only), scrolling inside its own box.
- Category and year filters use the existing `FilterChip`.
- **Not built yet:** Review & publish thumbnails and the publish-blocked message naming the photo (row names for gallery photos are added to `useLiveRowNames`).

## Services (`apps/admin/src/services/gallery/`)
- `gallery.ts`: `getGalleryPhotos`, `getGalleryCategories` (through the draft overlay, like `athletics`), draft writers via the existing `record_change` hooks: `createGalleryPhoto`, `updateGalleryPhoto`, `archiveGalleryPhoto`, `reorderPinnedPhotos` (one `record_changes` batch), `createGalleryCategory`, `updateGalleryCategory`, `reorderGalleryCategories`, `archiveGalleryCategory`.
- `gallery.constants.ts`: `GALLERY_TABLE`, `GALLERY_CATEGORIES_TABLE`, `GALLERY_QUERY_KEYS`.
- `gallery.types.ts`: re-use `GalleryPhoto`, `GalleryCategory` from `packages/domain`; add insert/update shapes.
- `apps/admin/src/services/media/media.ts`: `createMedia` gains `altPending?: boolean`. When true, alt text may be empty. Add an `updateMediaAlt` draft writer if none exists for gallery (reuse the one the image fields use).
- Barrel exports in `~services`.

## Hooks (`apps/admin/src/hooks/` — shared, domain-named)
- `useGalleryPhotos`, `useGalleryCategories`: queries plus draft mutations, `message.error` on failure, invalidate on success.

## Bulk upload
- `GalleryPage/hooks/useGalleryBulkUpload.ts`: takes `File[]`, runs a queue (concurrency 3). Per file: reuse the resize + two-size upload from `useImageUpload` (extract the resize/upload part into `uploadResizedImage` inside `useImageUpload` if it is not already separable; do not duplicate), call `createMedia({ altPending: true, ... })`, then `createGalleryPhoto` with `schoolYearId` = current year, `categoryId` = active chip (or null).
- Per-file result: success, too big (5 MB limit), wrong type, storage full (`StorageFullError`). Show a compact result list; failed files can retry.
- Accept webp, jpeg, png only; tell the user the limits in the dropzone text (read the constants from `useImageUpload`).

## Page (`apps/admin/src/pages/GalleryPage/`)
Sibling folders, each with `index.ts`:
- `GalleryPage.tsx` (composes; uses `usePageSave`/lock hooks like other pages; `useSetPageTitle("Gallery")`; plus-button primary action opens the file picker).
- `GalleryFilters/` — category chips + year `Select` (Current year, Every year only, each past year) + "Needs a description" chip shown only when some exist.
- `HomePinsStrip/` — "Shown on home" sheet with up to 5 `PinnedPhotoTile`s, drag reorder via `SortableList` (existing), empty text "No photos pinned. The site shows the newest photos."
- `PhotoGrid/` and `PhotoTile/` — thumbnail (`ImagePreview`), hover/focus tools: star, archive; "Needs a description" tag; click opens the dialog.
- `GalleryDropzone/` — drag area and button; also accepts drops anywhere on the sheet.
- `BulkUploadProgress/` — list of uploads in progress and errors.
- `PhotoDialog/` — `ImageAltTextField`, `FocusPointDialog` trigger, `Input` title, `TextArea` caption, category `Select`, year `Select` with "Every year (evergreen)", `DatePicker` taken-on. Each field uses `useAutosaveField`. Footer text "Changes save to your draft as you type." + Done. Dialog uses `destroyOnHidden`.
- `CategoriesDialog/` — list with `DragSortCardList`, inline rename (autosave on blur), archive. Add row at the bottom.
- `GalleryEmptyState/` — upload prompt when there are no photos.
- `GalleryPage.hooks.ts` / `hooks/` — filter state (`?category`, `?year` in the URL), pin toggle handler that checks `GALLERY_HOME_PIN_LIMIT` first, derived lists with `useMemo`.
- `GalleryPage.types.ts`, `GalleryPage.constants.ts` (filter keys, `ALL` sentinel as an enum, no magic strings).
- `GalleryPage.utils.ts` (pure: filter and sort, uses `isGalleryPhotoYearVisible`).

## Read-only
`useIsReadOnly()` true: no dropzone, no star, no drag, dialog fields readonly (`isReadonly`).

## Review & publish
- Add a Gallery group to the review list (title = photo title or "Untitled photo", with a thumbnail). A photo whose media is still pending is listed as "Needs a description" and the Publish button explains why it is blocked, using the server message from backend 54 as fallback.

## Mobile (390px)
Grid two columns, strip scrolls inside its own box, filters wrap into a horizontal chip scroller, dialogs become bottom sheets like the others, add button is the square-rounded plus.

## Checks
`pnpm --filter admin typecheck`, `pnpm --filter admin lint`, `vite build`.
