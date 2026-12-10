# 59 — Retire the book_list document type (backend)

## Parent
`tickets/66-retire-book-list-document`

## Why
`book_list` documents are replaced by `course_grades.book_list`. Postgres cannot drop an enum value, so the type is recreated.

## End state
- `document_type` has no `book_list`. `document_type_sections` has no `book_list` row.
- No `documents` row, `media` row, pending `draft_changes` row refers to a book list.
- Stored PDFs are not deleted by SQL (Storage blocks it); the migration prints their paths for removal via the Storage API.
- `preview_school_year_rollover` / `start_school_year_to_draft` have no `archive_book_lists` option and no `book_lists` count.
- `backend/types/database.types.ts` regenerated.

## Builds on
`20260101000100_enums.sql`, `20260101000500_media.sql`, `20260101001700_announcements_documents.sql`, `20260101008800_rollover_gallery_option.sql`

## References
`docs/schema.md` §2.11 (draft engine), `backend/seed-assets/SEED-DECISIONS.md`
