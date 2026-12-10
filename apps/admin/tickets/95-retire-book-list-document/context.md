# 95 — Retire the Book list document type (admin)

## Parent
`tickets/66-retire-book-list-document`

## Why
Book lists are edited per course and grade (ticket 87). The Documents screens, rollover page and first-run checklist still offer "Book lists" as an upload.

## End state
- Documents: no Book list type, no per-grade grouping, no grade field in the setup dialog, no filename-to-grade guessing.
- Year rollover: no "Archive book lists" switch, no count line, no `archiveBookLists` value.
- First-run checklist: "Upload book lists" step removed; a replacement step is not added (course book lists are optional content).
- Staff guide and ticket notes updated.

## Builds on
`packages/domain/tickets/27-retire-book-list-document`, `backend/tickets/59-retire-book-list-document`, admin tickets 19, 33, 46, 47, 48, 87

## References
Files below.
