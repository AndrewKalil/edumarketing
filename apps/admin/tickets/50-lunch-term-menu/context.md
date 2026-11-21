# Admin ticket 50 — Lunch page term menu

## Parent
`tickets/39-document-cleanup-and-lunch-menu/context.md`

## Why
The canteen uploads a PDF menu for the whole term. It belongs with the lunch screens, but it is the same document as any other, so it must show on the Documents page too.

## End state
- The Lunch page topbar has an icon-only `FileUp` button, tooltip "Upload term menu", for people who may create `lunch_menu` documents.
- It opens the same drop dialog as Documents. Dropped files become `lunch_menu` documents and the setup modal opens at once (name, school year, description; the type is preset). Uploading, setup and edit work exactly as on the Documents page.
- Under the week summary, a "Term menus" strip lists the current non-archived `lunch_menu` documents (name, size). Clicking one opens the edit modal. It hides when there are none.
- The documents appear on the Documents page under "Lunch menus", and can be archived or deleted there.

## Builds on
- `apps/admin/tickets/47-document-upload-modal`, `48-document-setup-modal`
- `apps/admin/tickets/37-lunch-ux-polish` (topbar actions)

## References
- `apps/admin/src/pages/LunchPage/`
- `apps/admin/src/components/DocumentUploadDialog`, `DocumentSetupDialog`

## As built
- `useDocumentUploadFlow` and `useDocumentModalParams` now live in `src/hooks` and are shared by the Documents and Lunch pages. `presetType` on the upload panel and dialog gives dropped files the lunch menu type.
- Lunch page: `FileUp` topbar button (tooltip "Upload term menu"), `TermMenuStrip` under the week summary, and the upload and setup dialogs. The strip hook is `useLunchTermMenu` in `TermMenuStrip/TermMenuStrip.hooks.ts`.
- Not done: manual QA, including a canteen-only section editor.
