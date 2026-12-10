# 27 — Remove DocumentType.BookList (domain)

## Parent
`tickets/66-retire-book-list-document`

## Why
Domain enums mirror SQL. After backend 59 the value no longer exists.

## End state
- `DocumentType.BookList` gone from `packages/domain/src/enums/enums.ts`.
- `DOCUMENT_TYPE_SECTION` (`permissions/permissions.constants.ts:52`) has no entry for it.
- `splitBookList`, `BOOK_LIST_LINE_BREAK` and the `bookList` fields in `academics/*` stay: they serve `course_grades.book_list`.
- Domain typecheck passes; every app that referenced the removed member fails typecheck until its own ticket lands, so merge with admin 95 and site 30.

## Builds on
`backend/tickets/59-retire-book-list-document`

## References
`packages/domain/src/enums/enums.ts`, `permissions/permissions.constants.ts`
