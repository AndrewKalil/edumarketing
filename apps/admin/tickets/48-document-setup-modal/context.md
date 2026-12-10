# Admin ticket 48 — Document setup and edit modal

## Parent
`tickets/38-documents-redesign/context.md`

> Retired by `tickets/66-retire-book-list-document`: the Book list document type no longer exists; book lists are typed per course and grade.

## Why
After upload (ticket 47) each document needs a type and sometimes a grade. The same form is needed to edit an existing document. One modal serves both, so the separate `DocumentEditPage` can go. That page also still throws "Maximum update depth exceeded".

## End state
- `DocumentSetupDialog` opens from the URL:
  - `?setup=<id>,<id>,…`: setup mode, one task per document. Header "Document 2 of 5" with Back, Next and Done; moving to the next task is just navigation (fields autosave, there are no Save buttons).
  - `?edit=<id>`: edit mode for one document (opened by clicking a card, a Review link or an announcement's Used by link). No stepper; a Close button.
- The body is the form: PDF file (`FileField`), name, type (only types the user may create), grade (book lists only, required for them), school year (defaults to current), description (optional). Edit mode also shows the "Used by" list (announcements that attach the document, plus the website area for its type).
- A missing property shows a quiet inline message under its field (for example "Choose a type"). The user may skip a task or close the modal; nothing blocks closing.
- Closing with something still missing leaves the draft row as it is; its card shows the warning icon from ticket 19.
- Each task has "Remove this upload" (setup mode) which deletes the draft row after a confirm that says the file keeps using storage until cleanup.
- Archive/Restore, Duplicate and Delete are icon buttons with tooltips in the modal footer, and also in an overflow menu on each card. Archiving a used document warns first (names the announcements). Delete is for school admins and only on archived or draft-made rows.
- `DocumentEditPage`, its route (`documents/:documentId`) and its lazy import are removed.

## Builds on
- `apps/admin/tickets/19-documents` (overlay hook with `missingFields`, `useDocumentUsage`)
- `apps/admin/tickets/47-document-upload-modal` (creates the rows and sets `?setup=`)
- `apps/admin/tickets/15-document-field-upload` (`FileField`)

## References
- `apps/admin/src/pages/DocumentEditPage/` (details card, usage card and actions to move into the modal)
- `apps/admin/src/pages/LunchPage/` item drawer (`apps/admin/tickets/39-lunch-item-drawer`) for the drawer/modal form pattern

## As built
- `DocumentSetupDialog` (with `DocumentSetupForm`, `DocumentUsageList`, `DocumentActionButtons`) is mounted in `DocumentsPage`. `useDocumentModalParams` (`openEdit`, `openSetup`, `close`) is exported from `~components` for cards and links.
- `useDocumentActions` is shared by the modal footer buttons and the card menu panel.
- Review issue links (ticket 46) and announcement links should use `documents?edit=<id>`; ticket 46's code is not built yet.
- Not done: manual QA against a live Supabase.
- The modal opens as soon as files are dropped, before their uploads finish. While a file uploads the form shows "Uploading the file" and the details stay editable; a failed upload shows an error with "Try again". `DocumentSetupDialog` takes `uploads` and `onRetryUpload` from the Documents page.
