# Admin 76 — Retire the calendar upload

## Parent
`tickets/54-calendar-subscribe-pdf/context.md`

## Why this ticket exists
The website now builds the calendar itself. Offering to upload one would suggest parents will see it.

## What you will have at the end
"Calendars" is not offered when uploading or retyping a document. Calendar documents that already exist stay listed, so staff can archive or retype them.

## Builds on
`47-document-upload-modal`, `48-document-setup-modal`.

## References
- `apps/admin/src/utils/getCreatableDocumentTypes.ts`
- `apps/admin/src/services/documents/documents.constants.ts`
