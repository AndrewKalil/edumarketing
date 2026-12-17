# QA checklist
- [ ] The migrations apply to the existing local database without a reset
- [ ] `public_api.schools` returns all six columns to anon
- [ ] Local Sunland holds the flyer values; other schools are empty
- [ ] A school admin's change to any of them records a draft change and publishes
- [ ] A non-admin cannot record a change to any of them
- [ ] Existing drafts are untouched
- [ ] `backend/types/database.types.ts` is regenerated, not hand-edited
- [ ] On staging, Sunland's live tables are identical before and after the draft is written
