# Technical implementation

1. `src/enums/enums.ts:24` remove `BookList = "book_list",`.
2. `src/permissions/permissions.constants.ts:52` remove `[DocumentType.BookList]: SectionKey.Documents,`.
3. Comment above `DocumentType` stays accurate: values mirror `document_type` in SQL after migration `20260101009900`.

```
pnpm --filter @edumarketing/domain typecheck
npx eslint --fix packages/domain/src/enums/enums.ts packages/domain/src/permissions/permissions.constants.ts
```
