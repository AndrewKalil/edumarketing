# Ticket 19 — Documents

## Parent
`tickets/08-admin-content-screens/context.md`. The redesign is also tracked under `tickets/38-documents-redesign/context.md`, which lists this ticket as a child.

> Retired by `tickets/66-retire-book-list-document`: the Book list document type no longer exists; book lists are typed per course and grade.

## Why this ticket exists
The school's PDF library: book lists by grade, forms, menus, handbooks. Staff need to find, upload, replace, and archive files knowing what pages use them.

## What you will have at the end
A Documents page that shows documents as flat cards grouped by type (collapsible), with two rows of sticky filters, a compact storage meter split by type (school admins), and a warning icon on any card that is missing required properties. Uploading and editing happen in modals (tickets 47 and 48), not on a separate page.

## What this builds on
Tickets 08–10, 15; backend 06, 08, 18, 20.

## Key concepts
**Document types and sections.** Anyone with the `documents` section may manage every type; other section editors may upload only the types tied to their section (lunch → `lunch_menu`, athletics → `athletics_form`, …) or pick existing ones. The type select lists only the types the user may create; the database enforces the same rule (draft engine).

**Cards, grouped by type.** One group per type in the fixed order of design §11.10, each with a collapsible header (chevron, sentence-case label, count `Tag`). A card shows PDF icon, name, grade and school year, size, status, and a "Used by N announcements" hint. Cards are flat: 1px `--color-line` border, white background, no shadow, a 100 ms background tint on hover (the only motion). Clicking a card opens the setup/edit modal (ticket 48) at `?edit=<id>`. Book lists are ordered by grade, others by name; the Name | Size sort switches to biggest first.

**Filters, always sticky.** Row 1: search, full width. Row 2: type, school year, Name | Size sort, "Show archived". Row 2 is one line on desktop (`lg`), two columns by two rows on tablet (`sm`), and stacked vertically on a phone. There is no filters drawer. The whole zone is sticky under the topbar.

**Incomplete documents.** A document is incomplete when it has no file, no name, no type, or is a book list without a grade. The card shows a warning icon (focusable, `--color-warning`) whose tooltip lists what is missing, for example "Choose a type" or "Choose a grade for this book list". The same state feeds the dashboard "Needs attention" list and ticket 46's Review block.

**Empty state.** With no documents at all the page shows the drop zone from ticket 47 in place of the list.

**Used by.** A list of announcements that attach this document, shown in the modal (ticket 48). Archiving a used document warns in the dialog.

**Storage meter (split by type, compact).** "Using 312 MB of 1 GB" from `school_storage_usage` (school admins only), below the filters and scrolling away with the page. A slim one-line header and a thin bar split into segments by document type. Warning at 80%, danger at 95%. Clicking a segment sets the type filter and `sort=size`.

**Admin standards over the PDF.** See the table in `tickets/38-documents-redesign/context.md`.

## Affected files
`src/pages/DocumentsPage/*` (list, cards, filters), `src/components/StorageMeter/*`, `src/components/DocumentStatusBadge/*`, services `documents`, `media`, hooks `useDocumentOverlay`, `useDocumentUsage`, utils `getCreatableDocumentTypes`, `groupDocuments`, `getStorageBreakdown`, `getStorageLevel`, `guessGradeFromFileName`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.10, §9.2, §12.4
- `sunland-design-pdfs/03_admin/14_documents.pdf` (the cards replace its table)
- Backend `06-media` (`document_type_sections`), `08-announcements-documents`

## As built
- Documents page shows flat cards grouped by type (`DocumentCardGroup`, `DocumentCard`), two-row filters, one line on desktop, 2x2 on tablet, stacked on a phone (`DocumentsFilters`, `DocumentsFilterFields`), a compact `StorageMeter`, and a warning icon (`DocumentIncompleteIcon`) driven by `getMissingDocumentFields`.
- Overlay entries carry `missingFields` and `isIncomplete`; `SchoolDocument.type` is nullable; the dashboard "Needs attention" list has a "Documents that need details" item.
- Card overflow menu is an antd `Popover` (the `Dropdown` `popupRender` prop is blocked by lint rules), mounted lazily so the actions hook runs only for the opened card.
- Shared upload code: `uploadDocumentFile` and `StorageFullError` in `src/services/media`. "Used by" comes from the announcement overlay (`useDocumentUsage`). The 80/95% thresholds and `StorageLevel` live in `src/constants/storage.ts`; `getStorageUsage` stays in the dashboard service.
- Removed: `DocumentEditPage`, the `DocumentDetail` route, `BulkUploadDialog`, the table list.
- Not done: nothing run against a live Supabase yet; manual QA still to do.
