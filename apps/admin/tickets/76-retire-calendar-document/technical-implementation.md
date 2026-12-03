# Admin 76 — Technical implementation

- `documents.constants.ts`: add `RETIRED_DOCUMENT_TYPES: DocumentType[] = [DocumentType.Calendar]`; set `DOCUMENT_TYPE_PAGE_AREAS[DocumentType.Calendar]` to `null`.
- `getCreatableDocumentTypes.ts`: leave retired types out. Check `DocumentSetupForm.hooks.ts` still shows the current type of an existing calendar document.
- `DOCUMENT_TYPE_ORDER` is unchanged, so lists, filters and storage totals still count existing files.
- A member whose only document type was calendar (events section only) now has nothing to create on the Documents screen: confirm the add button is hidden for them. Event attachments (`EventEditPage/DocumentCard`) are not affected.
- No migration: the enum value stays.

## Gates
`pnpm -r typecheck && pnpm -r lint`
