# Ticket 15 — Document (PDF) field

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Book lists, forms, menus and guides are PDFs. They need a simple, safe upload: PDF only, up to 10 MB, clear errors, and the same draft linking as images.

## What you will have at the end
`FileField` (empty, uploading, filled, error), PDF upload to the `documents` bucket, `media` row creation, linking to `documents.file_media_id` through the draft.

## What this builds on
Tickets 08, 14 (shared upload helpers); backend 06, 08, 20.

## Key concepts
**No client conversion.** PDFs upload as chosen; the field validates type (`application/pdf` and `%PDF` magic bytes) and size (≤ 10 MB) before uploading.

**Replace.** The design says "Replacing the file keeps the same link". Files are immutable here, so Replace uploads a new file and points the **document row** at it; pages that use the document update when the change is published. The help text is adjusted accordingly: "Pages that link to this document will use the new file once you publish."

**No alt text.** Documents need a name and description on the owning row, not on the media.

## Affected files
`src/components/FileField/*`, shared upload helpers extracted from ticket 14 into `src/hooks/useStorageUpload.ts`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.8, §12.4
- `sunland-design-pdfs/03_admin/15_file-and-image-field-states.pdf`, `14_documents.pdf`
- Backend `06-media`, `08-announcements-documents`, `20-storage`

## As built
- `FileField` and its `FilledFile` state in `src/components/FileField`. The shared upload helper extraction (`useStorageUpload`) was not needed: both fields use `uploadMediaFile` and `createMedia` from `src/services/media`.
- Not done: upload progress and cancel.
