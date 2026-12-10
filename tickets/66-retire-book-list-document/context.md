# 66 — Retire the "book list" document type; Book lists page comes from courses

## Summary
Book lists live per course and grade in `course_grades.book_list` (free text, one book per line). The `book_list` document type (one PDF per grade) is redundant. Remove it everywhere. The site's Resources > Book lists section is generated from the course lists.

## Why
Two sources for the same data drift apart. Ticket 60 (owner decisions, 2026-12-08) made the per-course list the source. Ticket 64 already seeds no book-list documents and left this retirement for its own ticket.

## Owner decisions (2026-12-09)
- Resources > Book lists is **generated** from course lists: one section per grade, subject then books. Grade filter. Print-friendly (browser Print / Save as PDF).
- Generated PDF of the chosen grade(s), each grade on its own page: **in scope** (site 30), changed 2026-12-09.
- Existing `book_list` documents in real data: **deleted** (rows, their media rows, and their stored PDFs, plus any pending draft changes that touch them). Irreversible; the owner accepted this.
- Year rollover option "archive book lists": **dropped**. Book lists carry over unchanged.
- Never invent content: no titles or descriptions in code or seed.

## Scope
In: DB enum, rollover RPC, site PDF download, domain enum and permission map, admin Documents / rollover / first-run checklist / settings copy, site Resources Books section, docs and training guide.
Out: dropping `documents.grade` (column stays, no UI; separate cleanup); editing the book-list field on the course page (already built, ticket 87); tests (paused).

## Order
backend 59 → domain 27 → admin 95 and site 30 (independent of each other, both need 27).

## Children
| Area | Ticket | Folder |
|---|---|---|
| Backend | Rollover option removed; `book_list` documents deleted; `document_type` recreated without it; types regenerated | `backend/tickets/59-retire-book-list-document` |
| Domain | `DocumentType.BookList` removed, permission map, mirror test of enum values | `packages/domain/tickets/27-retire-book-list-document` |
| Admin | Documents, rollover page, checklist, settings, staff guide | `apps/admin/tickets/95-retire-book-list-document` |
| Site | Book lists section built from course grades | `apps/sites/sunland/tickets/30-books-from-courses` |

## Docs touched
`docs/schema.md` (lines ~41, 217, 261), `docs/training/staff-guide.md` (~96), tickets 19, 33, 38, 46, 47, 48, 87 (admin), backend 01, 08, 29, sunland 07: add a "retired by 66" note, do not rewrite history.
