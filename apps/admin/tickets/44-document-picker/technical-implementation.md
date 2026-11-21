# Ticket 44 — Technical implementation

## Component

`src/components/DocumentPicker/{DocumentPicker.tsx,.hooks.ts,.types.ts,.constants.ts,NewDocumentEditor/,index.ts}` and export from `src/components/index.ts`.

```ts
// DocumentPicker.types.ts
export interface DocumentPickerProps {
  label: string;
  tableName: string;            // owning row's table, e.g. ANNOUNCEMENTS_TABLE
  rowId: string;                // owning row id
  field: string;                // column holding the document id, e.g. AnnouncementField.DocumentId
  effectiveValue: string | null; // current document id from the overlay
  documentType: DocumentType;   // type used for "Upload a new PDF"
  listedTypes?: DocumentType[]; // types offered in the select; defaults to [documentType]
}
```

## Hook (`useDocumentPicker`)

Move the logic of `useAttachmentPicker` here, parameterised by the props above:
- Live documents: `useQuery` on `DOCUMENTS_QUERY_KEYS.list(schoolId)` (`getDocumentsWithMedia`), merged with the draft by `useOverlayRows`.
- Options: not archived, `listedTypes.includes(type)`, label `name || "Untitled document"`, with grade and year appended when present.
- `onUploadNewHandler`: `createRow({ tableName: DOCUMENTS_TABLE, initialValues: { name: "", type: documentType } })` then `enqueue` an `Update` change for `{ tableName, rowId, field }` pointing at the new id (as today).
- `onRemoveHandler`: `enqueue` an `Update` with `value: null`.
- `canUpload = canEditDocumentType(membership, documentType)`; hides the upload button when false.

## Migration

- `AttachmentPicker` keeps its public props (`announcementId`, `documentId`) and renders `DocumentPicker` with `tableName: ANNOUNCEMENTS_TABLE`, `field: AnnouncementField.DocumentId`, `documentType: DocumentType.AnnouncementAttachment`.
- `NewAttachmentEditor` moves to `DocumentPicker/NewDocumentEditor` (name and file fields for the new draft document), unchanged in behaviour.
- Delete the old `AttachmentPicker.hooks.ts` and `AttachmentPicker.constants.ts` once everything uses the shared ones.

## Copy

`DOCUMENT_PICKER_COPY`: `placeholder` "Choose an existing document", `uploadNew` "Upload a new PDF", `remove` "Remove document", `untitledDocument` "Untitled document". The announcement wrapper passes `label: "Attachment"`.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
