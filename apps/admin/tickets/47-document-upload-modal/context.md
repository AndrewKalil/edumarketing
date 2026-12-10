# Admin ticket 47 — Document upload modal

## Parent
`tickets/38-documents-redesign/context.md`

> Retired by `tickets/66-retire-book-list-document`: the Book list document type no longer exists; book lists are typed per course and grade.

## Why
Today a new document opens a blank edit page before any file exists. Staff should drop files first and describe them after. This ticket is the upload half: take up to 5 PDFs, check storage, upload them, and create one draft document per file. Ticket 48 then walks the user through the details.

## End state
- The topbar plus on the Documents page opens `DocumentUploadDialog`: a drop zone ("Drop PDFs here, or choose files") that takes **up to 5 PDFs**, each ≤ 10 MB.
- Before anything uploads, a check compares the total size with the storage still available. If the files do not fit, nothing uploads and the dialog says by how much ("These files need 12 MB more than your school has left. Archive old documents or upload fewer files."). Sending more than 5 files is refused with "You can upload up to 5 files at a time."
- Files upload (three at a time). A file that fails (not a PDF, too large, upload error) is listed with the reason and a "Try again"; the others still go through.
- Each uploaded file immediately becomes a **draft document row**: `name` from the file name without `.pdf`, `fileMediaId`, `schoolYearId` = current year, **no `type`**. If the file name contains "Grade 4", "G4" or "Pre-K", `type` is preset to Book list and `grade` to that grade.
- When uploads finish, the dialog closes and the setup modal (ticket 48) opens on the first new document, with the rest queued (`?setup=<id>,<id>,…`).
- When the school has no documents, the Documents page shows the same drop zone inline instead of an empty list; dropping files there starts the same flow.

## Builds on
- `apps/admin/tickets/19-documents` (services, overlay hook, `guessGradeFromFileName`)
- `apps/admin/tickets/15-document-field-upload` (`validatePdf`, `uploadDocumentFile`)
- Replaces `components/BulkUploadDialog` (first pass of ticket 19)

## References
- `apps/admin/src/components/BulkUploadDialog/` (upload loop and batch `create` to reuse)
- `apps/admin/src/components/FileField/FileField.utils.ts` (`validatePdf`, `getFileErrorMessage`)
- `apps/admin/src/services/media/media.ts` (`uploadDocumentFile`, `StorageFullError`)
- `apps/admin/src/services/dashboard/dashboard.ts` (`getStorageUsage`)

## As built (revised)
- On drop, `DocumentUploadPanel` checks the count and the free storage, validates every file, then creates all draft documents in **one batch (`isBatch: true`)** and calls `onDropped(items)`. The batch flag matters: without it the save queue sends only the first change, which is why only one document was saved at first.
- The setup modal (ticket 48) opens immediately on `?setup=` for every dropped file. The uploads run in the background in `useDocumentUploads` (three at a time); each finished upload updates its document `file_media_id` through the draft. A failed upload shows "Try again" in the modal and on the card.
- Files that fail validation (not a PDF, over 10 MB) block the whole drop and are listed; nothing uploads until they are fixed.
- The draft rows have no file until their upload finishes, so cards show a spinner instead of the warning icon while uploading.
- `checkUploadAllowed` is in `src/utils/checkUploadAllowed`. `BulkUploadDialog` is removed. Not done: manual QA against a live Supabase.
