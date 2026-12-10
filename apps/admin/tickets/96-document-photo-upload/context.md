# 96 — Upload a photo as a document (admin)

## Parent
`tickets/67-lunch-menu-photo`

## Why
Staff have the lunch menu as a photo, not a PDF. The Documents drop zone and the file field refuse everything but PDFs.

## End state
- Documents drop zone: "Drop PDFs or photos here, or choose files". Accepts PDF, JPG, PNG, WebP, up to 10 MB each, 5 at a time (as today).
- A photo gets the same flow: draft row, setup dialog, autosave. Setup dialog lets staff pick type **Lunch menus**. A photo with no type hint defaults to `other` as PDFs do.
- Validation checks the real file header (JPEG `FF D8 FF`, PNG `89 50 4E 47`, WebP `RIFF....WEBP`), not just the extension. A renamed file is rejected.
- Error copy: "Only PDF, JPG, PNG or WebP files can be uploaded."
- The media row stores the file's real mime type, not always PDF.
- Document cards and the setup dialog show an image icon for photos and the file name with its real extension. Open and Replace work for photos. "Reduce file size" hint appears only for PDFs.
- Replace on a PDF may swap in a photo and the reverse.
- The Lunch page "Upload menu" strip (`TermMenuStrip`) accepts photos too.

## Builds on
`apps/admin/tickets/15-document-field-upload`, `47-document-upload-modal`, `48-document-setup-modal`, `50-lunch-term-menu`, backend 60

## References
`apps/admin/src/components/FileField/`, `components/DocumentUploadPanel/`, `hooks/useDocumentUploads/`, `services/media/media.ts`

## As built
- Setup dialog, Lunch strip and drop zone share `DocumentUploadPanel`, so all three accept photos. `FilledFile` shows an image icon by mime; the Documents list card keeps the file icon (the list data has no mime type). Typecheck and eslint pass; browser QA not yet done.
- Fixed a save-queue race found while testing this: an edit queued while the previous save was refreshing the draft was never sent. A new document's file link (queued right after its create) was lost, so publishing failed with "must reference a PDF". `SaveQueue.run` now restarts itself when entries remain.
