# Ticket 47 — Technical implementation

## Constants and types

- `src/constants/documents.ts`: add `DOCUMENT_UPLOAD_MAX_FILES = 5`; keep `DOCUMENT_BULK_UPLOAD_CONCURRENCY` (rename to `DOCUMENT_UPLOAD_CONCURRENCY = 3`).
- `components/DocumentUploadDialog/DocumentUploadDialog.constants.ts`: `DocumentUploadStatus` enum (`Uploading`, `Uploaded`, `Failed`), copy object (title, drop title and hint, `tooManyFiles`, `notEnoughStorage(shortBytes)`, `retry`, `remove`).
- `DocumentUploadDialog.types.ts`: `DocumentUploadRowState` (`key`, `file`, `status`, `mediaId`, `errorMessage`), `DocumentUploadDialogProps` (`isOpen`, `defaultYearId`, `onClose`, `onUploaded(documentIds)`), `UseDocumentUploadOptions`.

## Pure util `checkUploadAllowed` (`src/utils/checkUploadAllowed/`)

`checkUploadAllowed({ files, bytesUsed, bytesLimit, maxFiles })` returns `{ isAllowed: true }` or `{ isAllowed: false, reason: TooManyFiles | NotEnoughStorage, shortBytes }`. `shortBytes = totalSize - (bytesLimit - bytesUsed)`. Options and result types in `checkUploadAllowed.types.ts`. Per-file type and size are still validated by `validatePdf` (`FileField.utils`).

## Hook `useDocumentUpload` (`DocumentUploadDialog.hooks.ts`)

Replaces `useBulkUpload`. Reuse its structure.
1. `onFilesAddedHandler(file, files)` (antd `Dragger.beforeUpload`; act on the first file of each selection): `getStorageUsage(schoolId)` (via `useQuery` cache or a direct call), run `checkUploadAllowed`; if refused set a dialog-level `notice` and add no rows.
2. If allowed, add one row per file and `runWithConcurrency({ items, limit: DOCUMENT_UPLOAD_CONCURRENCY, worker: uploadRow })`. `uploadRow` is as in `BulkUploadDialog.hooks.ts` (`validatePdf`, `uploadDocumentFile`, `StorageFullError`).
3. When no row is `Uploading` and at least one is `Uploaded`, build one `enqueue({ changes })` batch of `ChangeOp.Create` for the uploaded rows (value via `toSnakeCaseKeys`: `name`, `fileMediaId`, `schoolYearId`; plus `type` = `DocumentType.BookList` and `grade` when `guessGradeFromFileName(file.name)` is not null). Call `onUploaded(ids)` with the new row ids and close. Failed rows stay in the dialog until the user retries or removes them; "Done" closes and opens the setup modal for the documents that did upload.
4. A retry re-uploads the failed row only; creating the draft row for a retried file happens when it succeeds, appended to the queue.

## Components

- `components/DocumentUploadDialog/DocumentUploadDialog.tsx`: antd `Modal` + `Dragger` (`const { Dragger } = Upload`), row list as `DocumentUploadRow` (file name, spinner or reason, Try again, Remove). Footer: Close.
- `components/DocumentDropZone/DocumentDropZone.tsx`: the same `Dragger` markup without the modal, used for the empty state; both take `onFiles` from `useDocumentUpload`. The dialog and the empty state share the hook.
- Delete `components/BulkUploadDialog/` and its exports.

## Documents page wiring

- `DocumentsPage.hooks.ts`: `isUploadOpen` state; `onUploadedHandler(ids)` sets `?setup=` in the URL (ticket 48 reads it). `canUpload` = `getCreatableDocumentTypes(membership).length > 0`.
- Empty state: `totalCount === 0` renders `DocumentDropZone` instead of the `Empty` placeholder.
- Topbar plus: `Tooltip` "Upload documents", `aria-label` the same, `onClick` opens the dialog.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
