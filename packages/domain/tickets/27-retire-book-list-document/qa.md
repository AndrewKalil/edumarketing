# QA

- [ ] `DocumentType` has the same members as `document_type` after backend 59
- [ ] `DOCUMENT_TYPE_SECTION` has one entry per `DocumentType` member (typecheck proves it)
- [ ] `splitBookList` still splits course book lists line by line
- [ ] `grep -rn "DocumentType.BookList" apps packages` returns nothing
