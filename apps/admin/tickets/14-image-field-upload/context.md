# Ticket 14 — Image field and upload pipeline

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Photos of children and school life must be small, safe (no GPS in metadata), described for screen readers, and stored consistently. Every image in the system goes through one field component that resizes in the browser, uploads two sizes, records alt text and focus point, and links the result through the draft.

## What you will have at the end
`ImageField` with the four states from the design (empty, processing, filled, error), alt text, decorative option (where allowed), "Set focus point" dialog, Replace/Remove; the browser pipeline (decode → resize → WebP → strip EXIF → two variants → upload); `media` row creation; draft linking.

## What this builds on
Tickets 08, 09; backend 06 (media), 20 (storage), 18; `packages/domain` media path helpers.

## Key concepts
**Shared `ImageUpload` is not enough.** The shared-components `ImageUpload` uploads one file and returns a URL; this system also needs resizing, two variants, EXIF stripping, alt text, a `media` row and focus point. Build `ImageField` here; consider promoting it to `@kalortech/shared-components` later (promotion criteria in the package docs), flagged in the PR.

**Pipeline** (design §5.5 of the technical doc): longest side 2000 px (portraits 1200 px), WebP at quality 0.82 with JPEG fallback when WebP encoding is unavailable, EXIF dropped (canvas re-encode), plus a 1200 px variant; HEIC the browser cannot decode → catalogued iPhone message.

**Alt text before the row exists.** The upload happens first; the `media` row is inserted when the alt text (or "decorative") is confirmed, because the database refuses an image without one. Until then the field shows the dimmed preview and the alt input; the file is not yet referenced.

**Replacing = new media.** Files are immutable; Replace uploads a new file and a new `media` row and records a change to the owning field (`*_media_id`). Remove records `null`. Old media becomes an orphan cleaned by the housekeeping report (backend 28).

**Linking through the draft.** After the media row exists, the field calls `useAutosaveField` (mode `confirm`) for `…_media_id`; focus point and alt edits on an existing image are `record_change` on table `media` (any editor), so they appear in the review list too.

**Storage full** (design §12.4): before upload, `school_storage_usage` is checked; at/over the limit the catalogued message blocks the upload.

## Affected files
`src/components/ImageField/*` (+ `FocusPointDialog/`, `ImageProcessing.utils.ts`), `src/services/media/*`, `src/hooks/useImageUpload.ts`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.7, §12.4
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.5
- `sunland-design-pdfs/03_admin/15_file-and-image-field-states.pdf`
- Backend `06-media`, `20-storage`

## As built
- `ImageField` (+ `ImageDropzone`, `ImageAltForm`, `ImagePreview`, `FocusPointDialog`, `ImageErrorAlert`), `useImageUpload`, `processImage` (global util module), `src/services/media`.
- Paths follow backend 20: `�-2000.webp` stored in `media.path`, `�-1200.webp` next to it (`getResponsiveVariantPath` in `packages/domain/src/media`).
- Not done: upload progress and cancel mid-request (cancel ignores the result of a run in flight), a "Changed focus point" review renderer, `CROPS_BY_FIELD` per usage (the dialog shows wide, square and portrait crops).
- Two `ImageField`s on one page would share the alt text input id (`alt_text`), because label and input are tied by name. Needs a unique name per instance before a screen uses two.
