# Admin 100 — Combine photos into one PDF

## Parent
`tickets/77-photos-to-pdf/context.md`

## Why
Photos dropped together become separate documents, so the site can offer only one of them. Staff want one downloadable PDF.

## End state
`combineDocuments` is the merge engine; **ticket 101 decides when it runs**. It runs only when the person chooses "Combine into a Uniform guide" for a drop of:

| Chosen files | Result |
|---|---|
| 2+ photos | One new PDF, one page per photo |
| 1 PDF + 1+ photos | The PDF's pages, then one page per photo |

- The document is named from the PDF if there is one, otherwise from the first photo (without extension); staff can rename it in the setup dialog. Its type is Uniform guide.
- Up to 20 files in a drop that contains photos (otherwise 5). Each file is still checked (real header, ≤ 10 MB).
- A page is A4, portrait or landscape to suit the photo; the photo is scaled to fit with a margin and centred, never stretched.
- Over 10 MB after shrinking: "The combined PDF is 14 MB, over the 10 MB limit. Remove some photos and try again."
- A PDF that cannot be opened (password-protected or damaged): "We can't add photos to this PDF. Upload the photos on their own, or use an unprotected PDF."
- While merging, the panel shows "Combining your files…".
- Without that choice (PDF only, one photo, several PDFs, a preset type, or "Keep as separate files") nothing is merged and files upload one document each, as before.

## Builds on
`apps/admin/tickets/47-document-upload-modal`, `96-document-photo-upload`

## References
- `apps/admin/src/components/DocumentUploadPanel/` (`useDocumentUpload`, `addFiles`)
- `apps/admin/src/components/FileField/FileField.utils.ts` (`validateDocumentFile`)
- `apps/admin/src/hooks/useDocumentUploads/` (uploads the resulting file as today)
