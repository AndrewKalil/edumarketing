# Ticket 48 — Technical implementation

## URL state

- `DOCUMENT_SETUP_PARAM = "setup"` (comma list of ids), `DOCUMENT_EDIT_PARAM = "edit"` in `DocumentsPage.constants.ts`.
- `useDocumentSetup` (in `components/DocumentSetupDialog/DocumentSetupDialog.hooks.ts`) reads both with `useSearchParams`. Mode = setup if `setup` has ids, else edit if `edit` is set, else closed. `index` of the current task is local state; ids that no longer exist (deleted or removed) are dropped from the queue.
- Closing deletes the params (`replace: true`).

## Components (`src/components/DocumentSetupDialog`)

- `DocumentSetupDialog.tsx`: antd `Modal`, `destroyOnHidden`, title "Set up document" / "Edit document", stepper line "Document {n} of {total}" (setup mode only).
- `DocumentSetupForm/`: moves the content of `pages/DocumentEditPage/DocumentDetailsCard` here. Props take a `SchoolDocument`; fields are `FileField`, `TextField`, `SelectField`, `TextAreaField` bound to `DOCUMENTS_TABLE` / `DocumentField`. Type options come from `getCreatableDocumentTypes` plus the current type disabled if not creatable. The type select starts empty with the placeholder "Choose a type" when `type` is null. Inline missing-field messages use `getMissingDocumentFields` (ticket 19).
- `DocumentUsageList/`: the Used by content from `DocumentUsageCard` without the card chrome (modal edit mode only). Links go to `../announcements/:id` and close the modal.
- `DocumentActionButtons/`: icon buttons for Archive/Restore, Duplicate, Delete. Logic moves from `pages/DocumentEditPage/DocumentActions/DocumentActions.hooks.ts` into `DocumentActionButtons.hooks.ts` unchanged (same copy, same `Modal.confirm` archive warning, `canDelete`, `isDeletable`). Duplicate opens the copy in edit mode by setting `?edit=<newId>`; Delete clears the URL params.
- `DocumentCardMenu` (in `pages/DocumentsPage/DocumentCard/`): an antd `Dropdown` with the same three actions using the shared hook; the trigger is an icon-only `Button type="text"` with `aria-label` "More actions". Because the project rule is icon buttons, not menus, this is the one agreed exception for list cards (record in `CLAUDE.md`).
- Footer: setup mode = Remove this upload (left), Back, Next / Done (right); edit mode = action buttons (left), Close (right).

## Removal of the edit page

- Delete `pages/DocumentEditPage/` (page, `DocumentActions`, `DocumentDetailsCard`, `DocumentUsageCard` once moved) and its export in `pages/index.ts`.
- Delete `SchoolRoutePath.DocumentDetail` from `constants/routes.ts` and the route + lazy import in `routes/AppRoutes/AppRoutes.tsx`.
- Update `DocumentUsageCard`-style links and any `documents/:id` usage to `documents?edit=<id>` (Review issue links in ticket 46; the picker in ticket 44 has no links).

## Draft rows and warnings

- Setup/edit never creates rows. "Remove this upload" calls `deleteRow({ tableName: DOCUMENTS_TABLE, rowId })` from `useAutosaveRow`.
- Incomplete state is only read from `useDocumentOverlay` (`isIncomplete`, `missingFields`). The modal shows the same messages per field.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
