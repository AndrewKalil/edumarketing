# Ticket 38 — Documents redesign

## Summary

Redesign the Documents area of the admin and everything that depends on the `documents` service: a card list grouped by type with sticky filters, an upload-first flow (drop files, then a short setup task per file), one modal for setting up and editing documents, a storage meter that shows what fills the storage, a shared document picker, storage-warning links, and richer Review rows for documents.

The Documents page follows the admin standards in the project `CLAUDE.md` where they differ from `sunland-design-pdfs/03_admin/14_documents.pdf`:

| PDF shows | This project does |
|---|---|
| In-page "Documents" title and "Upload a document" text button | Breadcrumb is the title, with a count badge. Create is an icon-only plus in the topbar with a tooltip that opens the upload modal |
| "Upload several book lists" text button | Removed: the upload modal takes up to 5 PDFs of any type |
| A table with one row per document | Flat cards grouped by type |
| Group headers in tracked capitals ("BOOK LISTS · 13") | Sentence case "Book lists" with a count `Tag` |
| "Reference:" banner | Not built (spec chrome) |
| Plain storage bar | Compact bar split by document type; a segment filters the list to that type, sorted by size |
| Edit on a separate page | Edit in the setup/edit modal at `?edit=<id>` |

## Goals

- Staff upload first and describe after: drop up to 5 PDFs, then complete one short task per file.
- Staff find, replace and archive PDFs, and see what pages use each one.
- Anything missing required details is obvious on the list, the dashboard and the review screen.
- School admins see what is filling storage and can act on it in one click.
- Every screen that needs "pick or upload a document of type X" uses one shared picker.

## Scope

In scope: admin app only (`apps/admin`). The `documents` table, `school_storage_usage` and the section-ownership rules already exist in the backend (backend tickets 06, 08, 18, 20).

Out of scope:
- Event documents (`events.document_media_id`) stay a raw `FileField`; they do not use a `documents` row.
- Tests (paused project-wide).

## Children

| Ticket | Folder | Description |
|---|---|---|
| 19-documents | `apps/admin/tickets/19-documents` | Card list, sticky two-row filters, compact split storage meter, incomplete warning, services and utils (existing ticket, rewritten) |
| 44-document-picker | `apps/admin/tickets/44-document-picker` | Shared `DocumentPicker`; announcements and later Admissions, Uniforms, Lunch, Athletics use it |
| 45-storage-warning-links | `apps/admin/tickets/45-storage-warning-links` | Dashboard storage item and the upload "storage full" error link to Documents sorted by size |
| 46-review-document-rows | `apps/admin/tickets/46-review-document-rows` | Review screen shows document names, file replacements as old file to new file with sizes, and blocks publish on missing details |
| 47-document-upload-modal | `apps/admin/tickets/47-document-upload-modal` | Upload modal and empty-state drop zone: up to 5 PDFs, storage check, draft rows created on upload |
| 48-document-setup-modal | `apps/admin/tickets/48-document-setup-modal` | Setup tasks (1 of N) and single-document edit in one modal; replaces the document edit page; card and modal actions |
