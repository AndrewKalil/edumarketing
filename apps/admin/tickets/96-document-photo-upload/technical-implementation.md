# Technical implementation (paths under `apps/admin/src/`)

- `services/media/media.constants.ts`: add `DOCUMENT_MIME_TYPES` (pdf, jpeg, png, webp) and `IMAGE_DOCUMENT_MIME_TYPES`. Keep `PDF_MIME_TYPE`.
- `components/FileField/FileField.constants.ts`: rename `NotPdf` to `UnsupportedType` (value `unsupported-type`); add `DOCUMENT_ACCEPT_ATTRIBUTE` = the four types joined by comma; magic-byte constants per type; update `FILE_FIELD_COPY` (dropzoneTitle "Add a PDF or photo", dropzoneHint "PDF, JPG, PNG or WebP, up to 10 MB.", `unsupportedType`). Rename `MAX_PDF_BYTES` to `MAX_DOCUMENT_BYTES`.
- `components/FileField/FileField.utils.ts`: `validatePdf` becomes `validateDocumentFile`: mime must be in `DOCUMENT_MIME_TYPES`, first 12 bytes must match that type's signature, then size check. Update `getFileErrorMessage` and the exhaustive switch. The "Try Reduce file size" text shows for PDFs only (pass the file's mime type in `FileUploadError`).
- `components/FileField/FileField.hooks.ts`, `hooks/useDocumentUploads/useDocumentUploads.ts`, `components/DocumentUploadPanel/DocumentUploadPanel.hooks.ts`: call `validateDocumentFile`.
- `components/DocumentUploadPanel/DocumentUploadPanel.constants.ts`: `PDF_EXTENSION_PATTERN` becomes `DOCUMENT_EXTENSION_PATTERN` (`/\.(pdf|jpe?g|png|webp)$/i`) for the name-from-file-name step; `PDF_ACCEPT` becomes `DOCUMENT_ACCEPT`; copy per End state.
- `services/media/media.ts` `uploadDocumentFile`: pass `file.type` as `mimeType` to `createMedia` (was hard-coded `PDF_MIME_TYPE`).
- Document card / setup dialog / `FileField` file row: choose icon by mime (lucide `FileText` vs `Image`). Mime comes from the media row; add it to the documents service type if missing.
- `pages/LunchPage/TermMenuStrip/*`: reuse the same accept and validation.
- `docs/training/staff-guide.md`: one line under Documents: a menu photo can be uploaded as a Lunch menu; it shows on the site only while no week menu is posted.

```
pnpm --filter admin typecheck
npx eslint --fix <each changed file>
```
No colour or radius literals. At most 15 files per commit; split FileField / upload flow / cards.
