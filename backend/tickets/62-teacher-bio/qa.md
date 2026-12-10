# QA

- [x] `pnpm db:reset` applies both migrations and the teacher seed
- [x] `people.bio_md` is null for every person not in the teacher seed
- [x] `public_api.people` returns `bio_md`
- [ ] A draft update of `bio_md`, then publish, changes the live row
- [x] Seeded teachers have role Teacher and `show_on_site = false`
- [x] A teacher already in `people.sql` is updated, not duplicated, and keeps the photo
- [x] Each seeded bio is only a "Teaches ..." line made of real course names
- [x] No student names anywhere in the seed
- [x] `pnpm db:types` regenerated; no hand edits
