# QA

- [ ] `pnpm db:reset` runs with no error
- [ ] `select enum_range(null::document_type)` has no `book_list`
- [ ] `document_type_sections` has no `book_list` row
- [ ] On a database that had book-list documents: after the migrations no `documents` row of that type, no orphan `media` row for them, a notice lists the PDF paths to remove from Storage, no pending `draft_changes` row naming them
- [ ] A document of another type with a pending draft change is untouched by the delete migration
- [ ] `preview_school_year_rollover` returns no `book_lists` key; `start_school_year_to_draft` runs when the options object still contains `archive_book_lists`, and ignores it
- [ ] Publishing a draft that creates a `handbook` document still works
- [ ] `pnpm db:types` leaves `"book_list"` only in `course_grades` columns
- [ ] `grep -r "'book_list'" backend/supabase/migrations` hits only migrations before 009700 and the course_grades column name
