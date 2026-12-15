# Technical implementation (paths under `apps/admin/src/`)

New dependency: `pnpm --filter admin add pdf-lib`. (WebP and PNG are decoded by the browser canvas, so pdf-lib only ever embeds JPEG.)

## 1. Constants
`constants/documents.ts` (next to `DOCUMENT_UPLOAD_MAX_FILES`): add `DOCUMENT_COMBINE_MAX_FILES = 20`.

`utils/combineDocuments/combineDocuments.constants.ts`:
```ts
export const PAGE_WIDTH_POINTS = 595.28;   // A4
export const PAGE_HEIGHT_POINTS = 841.89;
export const PAGE_MARGIN_POINTS = 24;
export const PHOTO_MAX_SIDE_PIXELS = 1600;
export const PHOTO_JPEG_QUALITIES = [0.82, 0.7, 0.6];   // tried in order until the result fits
export const PHOTO_SHRUNK_MAX_SIDE_PIXELS = 1200;        // last resort
export const COMBINED_MIME_TYPE = "application/pdf";
export enum CombineRefusal { TooManyPdfs = "too-many-pdfs", PdfUnreadable = "pdf-unreadable", PhotoUnreadable = "photo-unreadable", TooLarge = "too-large" }
```
Copy for the messages goes in `DocumentUploadPanel.constants.ts` (`DOCUMENT_UPLOAD_COPY`: `combining`, `mixedPdfs`, `pdfUnreadable`, `combinedTooLarge(sizeLabel)`). `tooManyFiles` and `dropHint` become functions of the limit, and the drop hint says "Up to 20 photos, or 5 PDFs, at a time".

## 2. `utils/combineDocuments/` (module: `combineDocuments.ts`, `.utils.ts`, `.types.ts`, `.constants.ts`, `index.ts`)
```ts
export interface CombineDocumentsOptions { files: File[]; maxBytes: number }
export type CombineDocumentsResult =
  | { isCombined: false; files: File[] }                       // nothing to merge: use the files as they are
  | { isCombined: true; file: File }                          // one PDF
  | { isCombined: false; refusal: CombineRefusal; sizeBytes?: number };
export const combineDocuments = async (options: CombineDocumentsOptions): Promise<CombineDocumentsResult>
```
Rules in `combineDocuments`:
- `pdfs` = files with `application/pdf`; `photos` = the rest.
- `photos.length === 0` or (`pdfs.length === 0` and `photos.length === 1`): `{ isCombined: false, files }`.
- `pdfs.length > 1` and photos present: refusal `TooManyPdfs`.
- Otherwise build the PDF with `PDFDocument`: start from `PDFDocument.load(pdfBytes)` when there is a PDF (a throw becomes `PdfUnreadable`), else `PDFDocument.create()`; for each photo in the given order add one page.
- Output name: the PDF's name, or the first photo's name with its extension replaced by `.pdf`. Type `application/pdf`.
- If `file.size > maxBytes`, retry once with `PHOTO_SHRUNK_MAX_SIDE_PIXELS` and the lowest quality; still over: refusal `TooLarge` with `sizeBytes`.

`combineDocuments.utils.ts` (browser-only, no React):
- `photoToJpegBytes({ file, maxSide, quality }): Promise<Uint8Array>`: `createImageBitmap(file)`, draw on a canvas scaled so the longest side is at most `maxSide`, **fill white first** (PNG transparency), `canvas.toBlob("image/jpeg", quality)`.
- `getPagePlacement({ imageWidth, imageHeight }): { pageWidth; pageHeight; x; y; width; height }`: landscape page when the image is wider than tall; image scaled to fit inside the page minus `PAGE_MARGIN_POINTS`, centred.
- `addPhotoPage(pdf, jpegBytes, size)` embeds with `pdf.embedJpg` and draws with the placement.
Types in `.types.ts`, not inline.

## 3. Wire into the drop (`components/DocumentUploadPanel/DocumentUploadPanel.hooks.ts`)
In `addFiles`, in this order:
1. File count: use `DOCUMENT_COMBINE_MAX_FILES` when any dropped file is not a PDF, else `DOCUMENT_UPLOAD_MAX_FILES`. (`checkUploadAllowed` takes `maxFiles`.)
2. Storage check and per-file validation: unchanged.
3. `setIsCombining(true)`; `const result = await combineDocuments({ files, maxBytes: MAX_DOCUMENT_BYTES })`; map a refusal to `setNotice(...)` and return.
4. `const finalFiles = result.isCombined ? [result.file] : result.files`; then the existing `items` / `enqueue` / `onDropped` code runs on `finalFiles`. The name step (`DOCUMENT_EXTENSION_PATTERN`) already strips the extension.
5. Return `isCombining` from the hook; `DocumentUploadPanel.tsx` shows `DOCUMENT_UPLOAD_COPY.combining` next to the existing busy state.

The hint text of the drop zone does not change. Add one line to the setup dialog's drop hint only if it already explains file types.

## 4. Docs
`docs/training/staff-guide.md`, under Documents: "Drop several photos together (or a PDF and photos) and they become one PDF. The photos go in the order you selected them."

## Not changed
Backend, the site, `TermMenuStrip`, `useDocumentUploads`, the media row (it stores `application/pdf` for the result).

```
pnpm --filter admin typecheck
npx eslint --fix <each changed file>
```
No colour or radius literals. At most 15 files per commit: split the `combineDocuments` module, then the drop wiring.

## As built
- `ENCODED_PHOTO_MIME_TYPE` (not `JPEG_MIME_TYPE`, which `processImage` already exports). `PHOTO_ATTEMPTS` holds the four size/quality tries. `willCombineFiles` is exported for ticket 101.
- A photo the browser cannot decode is refused with "We could not read one of the photos." (`PhotoUnreadable`).
- Typecheck and eslint pass. Not run in a browser yet (canvas and PDF output are unchecked).
