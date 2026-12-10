# 30 — Book lists from course lists (Sunland site)

## Parent
`tickets/66-retire-book-list-document`

## Why
The Resources page "Book lists" section downloads one PDF per grade from documents of type `book_list`. Those documents are retired; the books are in `course_grades.book_list`.

## End state
- Resources #books shows, per grade, each course (subject) with its books, one per line as typed. Grade filter (chips, several can be on at once) above; none chosen = all grades. Print stylesheet hides filters and nav and shows the chosen grade(s).
- "Download PDF" button makes one PDF of the chosen grades (all when none are chosen), made in the browser. Each grade starts on its own page; the school crest and name head every page. (Owner, 2026-12-09: moved into this ticket from "later".)
- Courses with no book text for a grade are omitted; a grade with none shows nothing. No books at all: the empty state ("Book lists coming soon") stays.
- Footer and nav links to `#books` stay.
- Nothing invented: no placeholder titles.

## Builds on
`apps/sites/sunland/tickets/07-resources`, `23-academics-catalog`, `packages/domain/tickets/27-retire-book-list-document`

## References
`apps/sites/sunland/src/pages/ResourcesPage/BooksSection/*`, `services/academics/academics.types.ts:72`, `pages/CoursePage/CoursePage.utils.ts` (existing `splitBookList` use)
