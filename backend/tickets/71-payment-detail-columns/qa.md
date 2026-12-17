# QA checklist
- [x] The migrations apply to the existing local database without a reset
- [x] `public_api.schools` returns all six columns to anon (the Sunland site reads them with the anon key)
- [x] Local Sunland holds the flyer values; other schools are empty
- [x] A school admin's change to a field records a draft change (checked with branch code, then undone)
- [ ] That change publishes
- [ ] A non-admin cannot record a change to any of them
- [x] Existing drafts are untouched (16 changes before and after)
- [x] `backend/types/database.types.ts` is regenerated, not hand-edited
- [x] On staging, Sunland's live tables are identical before and after the draft is written (announcements, payment rows and the profile row hashed before and after)
