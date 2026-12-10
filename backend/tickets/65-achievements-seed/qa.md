# QA

- [x] `pnpm seed:files` uploads 14 achievement files; every image URL (2000 and 1200) returns 200
- [x] `public_api.achievements` returns 8 rows, 3 featured, all featured have photos
- [x] `public_api.honours` returns the 3 new honours with their team names
- [x] `/achievements` shows highlights, merged ledger and no broken images
- [ ] `pnpm db:reset` from scratch loads the seed without error
- [ ] The school confirms every item, spelling and year in onboarding
