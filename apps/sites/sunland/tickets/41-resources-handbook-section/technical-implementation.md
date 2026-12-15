# Technical implementation

## Constants — `ResourcesPage.constants.ts`
- Remove `DocumentType.Handbook` from `FORM_DOCUMENT_TYPES`.
- Add the list of standalone document sections (Sunland's own choice; another school's site can list other types):

```ts
export const DOCUMENT_SECTION_TYPES: DocumentType[] = [DocumentType.Handbook];
```

## Copy — `src/constants/copy/resources.ts`
File is Windows-1252 encoded (CRLF): append with a byte-safe shell command; do not rewrite it with Write. Add:

```ts
export const DOCUMENT_SECTIONS_COPY: Partial<Record<DocumentType, { title: string; description: string }>> = {
  [DocumentType.Handbook]: { title: "Handbooks", description: "Guides for students and parents." },
};
```
The section anchor id is the document type value (`handbook`), so `ResourcesSectionId` is not extended.

## View — `ResourcesPage.utils.ts`, `.types.ts`
- `getDocumentSections(documents): DocumentSectionData[]`: for each type in `DOCUMENT_SECTION_TYPES` that has copy, `documents.filter(type)`; **drop types with no documents**. Each item resolves `{ id: type, title, description, documents }`.
- `ResourcesView` gains `documentSections: DocumentSectionData[]` (`{ id: string; title: string; description: string; documents: SchoolDocument[] }`). `forms` stays.

## Component
`DocumentSection/DocumentSection.tsx` (+ `.types.ts`, `index.ts`): `<Section id={id} className={ui.split48}>`; left `<h2 className={ui.h2}>` + `<p className={ui.muted}>`; right `<ul className={ui.rows}>` of `DownloadLink` (`getDocumentUrl(file.filePath)`, label `file.name`).

`ResourcesPage.tsx`: after `<FeesAndForms>`, `documentSections.map((section) => <DocumentSection key={section.id} {...section} />)`.

## Commands
`npx eslint --fix` on touched files, `pnpm --filter sunland typecheck`, then `pnpm --filter sunland build` once (the page is pre-rendered).
