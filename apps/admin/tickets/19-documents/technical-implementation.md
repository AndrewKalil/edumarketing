# Ticket 19 — Technical implementation

Table `documents`: `name` [blur], `description` [blur], `type` [change; restricted options], `grade` [change; required for book lists], `school_year_id` [change; default current], `file_media_id` [confirm via FileField].

## Already in place (first pass; keep)

`src/services/documents` (types, constants, `getDocuments`), `src/services/media` (`getMediaByIds`, `uploadDocumentFile`, `StorageFullError`), `src/hooks/useDocumentOverlay`, `src/hooks/useDocumentUsage`, `src/utils/{getCreatableDocumentTypes,guessGradeFromFileName,groupDocuments,getStorageBreakdown,getStorageLevel,runWithConcurrency}`, `src/components/{StorageMeter,DocumentStatusBadge}`, constants `DocumentSort`, `STORAGE_*_PERCENT`, `StorageLevel`.

## Services and overlay

- `SchoolDocument.type` becomes `DocumentType | null` in the UI shape: a document created by upload has no type until the user picks one. The row is created without `type` (the database default `other` applies at publish; Review flags the missing type through ticket 46).
- `normalizeDocument` (in `useDocumentOverlay.utils.ts`) stops defaulting `type` to `other`; it keeps `null`.
- `getMissingDocumentFields(document)` in `src/services/documents/documents.utils.ts` (pure): returns an array of messages: no file → "Add a PDF", empty name → "Add a name", no type → "Choose a type", book list with no grade → "Choose a grade for this book list". Constant copy lives in `documents.constants.ts` (`DOCUMENT_MISSING_FIELD_COPY`).
- `DocumentEntry` (in `useDocumentOverlay.types.ts`) gains `missingFields: string[]` and `isIncomplete: boolean`, computed in `useDocumentOverlay.ts`.
- Group helpers: `groupDocumentsByType` treats `type === null` as `Other`.

## Documents page (`src/pages/DocumentsPage`)

`ListPage` pattern, no in-page title.
- `useSetPageTitle("Documents")`; `count` = visible documents.
- `primaryAction` (topbar): one icon-only `Plus` button, tooltip "Upload documents", opens `DocumentUploadDialog` (ticket 47). The "Upload several" button is removed.
- `filters` (sticky) = `DocumentsFilters`:
  - Row 1: search input, full width.
  - Row 2: type `Select`, school year `Select`, Name | Size `Segmented`, "Show archived" `Checkbox`.
  - Both rows sit inside the `ListPage` sticky filter zone. Row 2 is a CSS grid: `grid-cols-1` on a phone, `sm:grid-cols-2` on tablet, `lg:grid-cols-4` on desktop (a quarter each). No drawer.
  - The row 2 controls are `DocumentsFilterFields`.
- Body, in order: `StorageMeter` (school admins), then `DocumentCardGroup` per group; when the school has no documents the body is the inline drop zone (ticket 47) instead.
- `DocumentCardGroup` (replaces `DocumentGroupList`/`DocumentGroupHeader`): header button (`aria-expanded`, toggles the URL `collapsed` param) and a responsive grid: 1 column on phone, 2 at `sm`, 3 at `lg`.
- `DocumentCard` (replaces `DocumentRow`): flat bordered card as in the context doc. Top line: `FileText` icon, name (`font-medium`, truncates), warning icon when `isIncomplete`. Under it: grade · year, size (`formatBytes`), `DocumentStatusBadge`, "Used by N announcements". The whole card is a button that sets `?edit=<id>`. The overflow menu (ticket 48) sits top right and stops click propagation.
- Warning icon (`DocumentIncompleteIcon`, sibling folder): `TriangleAlert` in a `button` with `aria-label` "Needs attention: {messages}" and an antd `Tooltip` listing each message; focusable and works on tap (clicking the card opens the modal anyway).
- Delete `DocumentRow/`, `DocumentGroupList/`, `DocumentGroupHeader/` and the `admin-table` markup from this page.

## `StorageMeter` (compact)

Same props and behaviour as built. Visual change only: no card padding block; a single row `Storage — Using X of Y` (`text-sm`), the bar `h-2`, the level message on the same row on `sm+`. Still `role="meter"`, still scrolls away.

## Dashboard

`NeedsAttention.constants.ts`: add `IncompleteDocuments = "incomplete-documents"` to `NeedsAttentionKey` and `NEEDS_ATTENTION_ORDER` ("N documents need details", links to `documents`). Count from `useDocumentOverlay().entries.filter(isIncomplete)`; shown to anyone who can edit documents.

## Files

`src/pages/DocumentsPage/{DocumentsPage.tsx,.hooks.ts,.constants.ts,.types.ts,DocumentCardGroup/,DocumentCard/,DocumentIncompleteIcon/,DocumentsFilters/{DocumentsFilters.tsx,DocumentsFilterFields/},index.ts}`
`src/components/StorageMeter/*`, `src/services/documents/documents.utils.ts`, `src/hooks/useDocumentOverlay/*`, `src/pages/DashboardPage/NeedsAttention/*`.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide (see `CLAUDE.md`). No test files or test QA items.
