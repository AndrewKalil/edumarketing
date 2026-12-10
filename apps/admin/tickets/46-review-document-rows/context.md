# Admin ticket 46 — Review rows for documents

## Parent
`tickets/38-documents-redesign/context.md`

> Retired by `tickets/66-retire-book-list-document`: the Book list document type no longer exists; book lists are typed per course and grade.

## Why
The Review screen already shows document names (`useLiveRowNames`) and media thumbnails (`MediaValue`). With the Documents page, a school admin reviews whole documents and file replacements, so rows need to say exactly what changes: "Document: Grade 4 book list", file X (182 KB) replaced by file Y (201 KB), and a missing grade on a book list.

## End state
- Row titles for documents read "Document: {name}"; new documents read "Document: {name} (new)"; archived read "(archived)".
- A `file_media_id` change shows old file name and size on one side and new file name and size on the other, each with an "Open" link, instead of a bare thumbnail.
- A book list with no grade shows a blocking message in the row: "Choose a grade for this book list" (mirrors the soft message on the edit page); Publish stays disabled until fixed.
- Bulk-created drafts (ticket 19) appear as separate "new" rows, one per document, under a "Documents" group.
- Field labels exist for `name`, `type`, `grade`, `school_year_id`, `description`, `file_media_id`.

## Builds on
- `apps/admin/tickets/19-documents`
- `apps/admin/tickets/10-review-publish-screen`
- `apps/admin/tickets/16-announcements` (original `ValueKind.Media` and `ValueKind.Reference`)

## References
- `apps/admin/src/pages/ReviewPage/ChangeRow/ChangeValue/ChangeValue.constants.ts`
- `apps/admin/src/hooks/useLiveRowNames/useLiveRowNames.ts`
- `apps/admin/src/constants/drafts.ts`
