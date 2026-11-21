# Admin ticket 44 — Shared document picker

## Parent
`tickets/38-documents-redesign/context.md`

## Why
`AttachmentPicker` (announcements) is the only "pick an existing document or upload a new one" control, and it is hard-wired to the `announcement_attachment` type. Admissions (application form), Uniforms (guide), Lunch (menu PDF) and Athletics (forms) all need the same control for their own document type. One shared picker avoids four copies.

## End state
- `DocumentPicker` in `src/components/DocumentPicker`, configured by the document type it creates and lists.
- The announcement `AttachmentPicker` is a thin wrapper (or is replaced) using `DocumentPicker` with `DocumentType.AnnouncementAttachment`.
- Behaviour is unchanged for announcements: choose an existing document, upload a new PDF (creates a draft `documents` row and links it), remove the link.
- The picker lists existing documents of the allowed types, shows each document's name, grade/year when set, and size, and never lists archived ones.
- "Upload a new PDF" is hidden when the user may not create the picker's type (`canEditDocumentType`).

## Builds on
- `apps/admin/tickets/19-documents` (services: `getDocumentsWithMedia`, `getCreatableDocumentTypes`)
- `apps/admin/tickets/16-announcements` (current `AttachmentPicker`)
- `apps/admin/tickets/15-document-field-upload` (`FileField`)

## References
- `apps/admin/src/pages/AnnouncementEditPage/AttachmentPicker/`
- `apps/admin/tickets/23-admissions/context.md` (first new consumer)

## As built
- `DocumentPicker` and `NewDocumentEditor` in `src/components/DocumentPicker`. It reads documents through `useDocumentOverlay` (live plus draft, with sizes) instead of a new `getDocumentsWithMedia` service.
- `AttachmentPicker` is now a thin wrapper; it lists documents of every type (as before) and uploads `announcement_attachment`. The old hook, constants copy and `NewAttachmentEditor` were removed.
- Options show grade and school year when set. "Upload a new PDF" is hidden when `canEditDocumentType` is false.
- Not done: nothing run against a live Supabase yet; manual QA still to do.
