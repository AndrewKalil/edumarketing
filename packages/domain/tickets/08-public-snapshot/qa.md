# Ticket 08 — QA checklist

- [ ] Contract test: snapshot of the seed equals the captured `public_api` output
- [ ] Changing a view in a migration without updating the builder fails the contract test
- [ ] Draft edits appear in the snapshot and not in live data
- [ ] An unconsented student and an archived row never appear, even when created in a draft
- [ ] Media fields (`imagePath`, `imageAlt`, `imagePosition`) match the views, including decorative → empty alt
- [ ] No function in the module reads the clock or fetches
- [ ] Coverage ≥ 90% on `src/snapshot`
