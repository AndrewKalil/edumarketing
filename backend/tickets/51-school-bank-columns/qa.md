# QA checklist
- [ ] The migrations apply to the existing local database without a reset
- [ ] `public_api.schools` returns both columns to anon
- [ ] Sunland holds `[Bank]` and `[number]`; other schools are empty
- [ ] A school admin's change to either field records a draft change and publishes
- [ ] A non-admin cannot record a change to either field
- [ ] Existing drafts are untouched
- [ ] `backend/types/database.types.ts` is regenerated, not hand-edited
