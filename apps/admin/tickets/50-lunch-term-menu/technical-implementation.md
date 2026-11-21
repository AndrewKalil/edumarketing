# Ticket 50 — Technical implementation

## Shared flow hook

Extract the upload state out of `DocumentsPage.hooks.ts` into `src/hooks/useDocumentUploadFlow`: `{ isUploadOpen, onOpenHandler, onCloseHandler, onDroppedHandler, uploads, onRetryUploadHandler }`, built on `useDocumentUploads` and `useDocumentModalParams`. `DocumentsPage` and `LunchPage` both use it.

## Preset type

`DocumentUploadPanelProps` and `DocumentUploadDialogProps` gain optional `presetType?: DocumentType`. In `useDocumentUpload` the created rows use `presetType` when given (it wins over the grade guess; a grade is only set for book lists).

## Lunch page

- `LunchPage.hooks.ts`: use `useDocumentUploadFlow`, `useDocumentOverlay` (entries filtered to `type === lunch_menu`, not archived), `canUpload = getCreatableDocumentTypes(membership).includes(DocumentType.LunchMenu)`.
- `LunchTopBarActions`: new optional `onUploadMenu` prop and an icon-only `FileUp` `Button` with a `Tooltip` "Upload term menu", shown when `canUpload`.
- `LunchPage.tsx`: render `TermMenuStrip` (new sibling folder `TermMenuStrip/`: label "Term menus", a row of small buttons with `FileText`, name and size) under `LunchWeekSummaryBar`; render `DocumentUploadDialog` with `presetType={DocumentType.LunchMenu}` and `DocumentSetupDialog uploads onRetryUpload`.
- Copy in `LunchPage.constants.ts` (`uploadMenu`, `termMenus`).

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
