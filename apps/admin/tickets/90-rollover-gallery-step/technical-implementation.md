# Technical implementation

The wizard has no per-item carry-over steps yet (ticket 82 is separate), so the Gallery step brings its own row and bulk buttons.

## Files (inside `YearRolloverPage/`)
- `GalleryStep/GalleryStep.tsx`, `GalleryStep.types.ts`, `GalleryStep.constants.ts`, `GalleryStep.utils.ts`, `index.ts`.
- `GalleryStepRow/` — thumbnail, title (or "Untitled photo"), category name, a three-option segmented control (Keep, Evergreen, Leave behind).
- - `hooks/useRolloverGallery.ts` loads live photos, keeps the choices; `YearRolloverPage.hooks.ts` moved to `hooks/useYearRolloverPage.ts`.
- Step `RolloverStep.Gallery` sits after Review. It is skipped when the closing year has no photos (steps list and Back/Next follow the visible steps).

## Behaviour
- Source list: photos of the closing year (`schoolYearId` = current year, not archived). Evergreen photos are not listed: they already carry.
- Default per photo: pinned → Keep; else Leave behind.
- Enum `GalleryCarryChoice { Keep, Evergreen, LeaveBehind }` in the step's `.constants.ts` (no string literals).
- `GalleryStep.utils.ts`: `buildGalleryRolloverOption(choices)` returns `{ keep: string[], evergreen: string[] }` for `p_options.gallery`.
- The wizard's submit hook passes `gallery` along with the existing options. The review summary adds "Gallery: N kept, N evergreen, N left behind" from `preview_school_year_rollover` (backend 54 counts), on the Confirm step; `RolloverPreview` gains `galleryKeep`, `galleryEvergreen`, `galleryLeftBehind`.
- Pinned photos set to Leave behind or Evergreen: the pin stays. Show a note in the row: "Still shown on the home page" for Evergreen; for Leave behind, "Leaves the site; its home pin is dropped when the year changes". The mosaic helper skips hidden photos, so no data change is needed.

## Mobile
Rows stack; the segmented control becomes a select below `md`.

## Checks
`pnpm --filter admin typecheck`, `lint`, `vite build`.
