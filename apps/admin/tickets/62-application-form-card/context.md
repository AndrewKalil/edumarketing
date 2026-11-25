# Admin ticket 62 — Application form card

## Parent

`tickets/44-admissions-redesign`

## Why

The public Admissions page links the published document of type `application_form`. `DocumentPicker` cannot be used: it needs an owning row and column, and admissions has none.

## End state

A card on the Admissions board showing the school's single live `application_form` document (name, size, status).
- **With a form:** "Replace file" and "Remove" (archive, with undo) actions; Replace opens the existing document modal (`openEdit`), where the file can be swapped.
- **Without one:** empty state "No application form yet / Without one, the website says to ask the office for a copy." with "Upload form (PDF)", which opens `DocumentUploadDialog` with `presetType=ApplicationForm` and then the setup modal.

## Technical implementation

`ApplicationFormCard` (page subcomponent) over `useDocumentOverlay`, `useDocumentUploadFlow`, `useDocumentModalParams`. The current form is the newest non-archived entry whose `document.type === DocumentType.ApplicationForm`. The page mounts `DocumentUploadDialog` and `DocumentSetupDialog`.

## QA

- [ ] Upload creates a document of type application form and opens setup
- [ ] Replace opens the document modal
- [ ] Remove archives with undo
- [ ] Read-only hides the actions
