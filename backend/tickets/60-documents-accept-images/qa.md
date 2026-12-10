# QA

- [x] `pnpm db:reset` applies the new migration with no error
- [x] Inserting a `media` row (bucket `documents`, `image/jpeg`) succeeds
- [ ] Inserting a `media` row (bucket `documents`, `text/html`) fails on `media_bucket_mime`
- [ ] A JPG uploads to the `documents` bucket; an `.exe` is refused by Storage
- [ ] `public_api.documents` returns `mime_type = 'image/jpeg'` for the new row
- [ ] `pnpm db:types` leaves `database.types.ts` unchanged
