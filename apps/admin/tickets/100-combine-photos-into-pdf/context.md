# Admin 100 — Combine photos into one PDF

## Parent
`tickets/77-photos-to-pdf/context.md`

## Why
Photos dropped together become separate documents, so the site can offer only one of them. Staff want one downloadable PDF.

## End state
A drop in `DocumentUploadPanel` (the upload dialog and the empty Documents page; Replace in the setup dialog uses `FileField` and is unchanged):

| Dropped | Result |
|---|---|
| 1 PDF | One document, the PDF as is |
| 2+ PDFs | One document per PDF, as today |
| 1 photo | One document, the photo as is (ticket 96, lunch menus) |
| 2+ photos | **One** document: a new PDF, one page per photo |
| 1 PDF + 1+ photos | **One** document: the PDF's pages, then one page per photo |
| 2+ PDFs + photos | Refused: "Add photos to one PDF at a time." Nothing uploads |

- The new document is named from the PDF if there is one, otherwise from the first photo (without extension). Staff can rename it in the setup dialog as now.
- Up to 20 files in a drop that contains photos (otherwise 5, as now). Each file is still checked (real header, ≤ 10 MB).
- A page is A4, portrait or landscape to suit the photo; the photo is scaled to fit with a margin and centred, never stretched.
- If the finished PDF is over 10 MB, the drop is refused: "The combined PDF is 14 MB, over the 10 MB limit. Remove some photos and try again."
- A PDF that cannot be opened for adding pages (password-protected or damaged) is refused: "We can't add photos to this PDF. Upload the photos on their own, or use an unprotected PDF."
- While merging, the panel shows "Combining your files…".

## Builds on
`apps/admin/tickets/47-document-upload-modal`, `96-document-photo-upload`

## References
- `apps/admin/src/components/DocumentUploadPanel/` (`useDocumentUpload`, `addFiles`)
- `apps/admin/src/components/FileField/FileField.utils.ts` (`validateDocumentFile`)
- `apps/admin/src/hooks/useDocumentUploads/` (uploads the resulting file as today)
