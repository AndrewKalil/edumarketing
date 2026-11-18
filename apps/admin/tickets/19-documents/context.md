# Ticket 19 — Documents

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The school's PDF library: book lists by grade, forms, menus, handbooks. Staff need to find, upload, replace, and archive files knowing what pages use them.

## What you will have at the end
Grouped list (by type, collapsible), filters (type, school year), storage meter (school admins), edit screen (file field, name, type, grade for book lists, school year, description), "Used by" list, bulk upload for book lists, and the section-ownership rules for who may upload which type.

## What this builds on
Tickets 08–10, 15; backend 06, 08, 18.

## Key concepts
**Document types and sections.** Anyone with the `documents` section may manage every type; other section editors may upload only the types tied to their section (lunch → `lunch_menu`, athletics → `athletics_form`, …) or pick existing ones. The type select therefore lists only the types the user may create; the database enforces the same rule (draft engine) so a changed client cannot bypass it.

**Used by.** A list of announcements that attach this document (and the page areas that show documents of this type). Archiving a used document shows a warning in the dialog. Query: announcements where `document_id = :id` (live + overlay).

**Bulk upload for book lists.** "Upload several": multiple PDFs, grade guessed from file names (`Grade 4`, `G4`, `Pre-K`), a review table to confirm grades and the school year, then one batch of `create` changes. All are drafts; the review screen publishes them.

**Storage meter.** "Using 312 MB of 1 GB" from `school_storage_usage` (turns warning at 80%, danger at 95%); school admins only.

## Affected files
`src/pages/{DocumentsPage,DocumentEditPage}/*`, `src/components/{DocumentGroupList,StorageMeter,BulkUploadDialog}/*`, services `documents`, `storage`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.10, §9.2, §12.4
- `sunland-design-pdfs/03_admin/14_documents.pdf`, `15_file-and-image-field-states.pdf`
- Backend `06-media` (`document_type_sections`), `08-announcements-documents`
