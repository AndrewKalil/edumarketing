# QA

- [ ] Documents: the type list and filters have no "Book lists"
- [ ] Uploading `book_list_gr_12.pdf` creates no grade hint; the setup dialog shows no grade field
- [ ] Setup dialog for any type has no grade field and no "grade missing" message
- [ ] Year rollover: Review changes has no book-list switch; Confirm and Success have no book-list line
- [ ] A rollover completes and course book lists (`course_grades.book_list`) are unchanged afterwards
- [ ] First-run checklist has no "Upload book lists" step and its progress count is correct
- [ ] Course page still saves a book list per grade (autosave) and "Copy to other grades" works
- [ ] `pnpm --filter admin typecheck` and eslint pass with zero warnings
- [ ] Documents and rollover pages checked at 390px, no sideways scroll
