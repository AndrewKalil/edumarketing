# Ticket 15 — Technical implementation

`validatePdf(file)` in `FileField.utils.ts`: size ≤ `MAX_PDF_BYTES` (10 * 1024 * 1024), MIME `application/pdf`, first five bytes `%PDF-`; returns a typed error enum mapped to copy: not a PDF ("Only PDF files can be uploaded. In Word or Google Docs, use File → Download → PDF."), too large ("This file is 14.2 MB. The limit is 10 MB. Try 'Reduce file size' when saving the PDF." with the real size), failed (Retry).

Upload path `{school}/{yyyy}/{uuid}-{slug}.pdf`; `createMedia` with `bucket: "documents"`; value = media id; wired with `useAutosaveField(confirm)` on `file_media_id`. The "Open" action links to the public URL in a new tab; the filled state shows file name, size (`formatFileSize`), "Open", "Replace file", "Remove" (Remove is disabled on documents because the file is required: "A document needs a file. Replace it, or archive the document.").

## Tests
`validatePdf` cases (wrong type, renamed `.exe`, 10 MB exact, 10 MB + 1, empty file); upload progress and cancel; replace creates a new media row and updates `file_media_id` via a draft change; remove disabled for required files; axe.
