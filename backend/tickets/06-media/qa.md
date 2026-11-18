# Ticket 06 — QA checklist

- [ ] `pnpm db:reset` applies `0005_media` before `0006_school_identity`
- [ ] Image row with no alt and `is_decorative = false` is rejected with `media_alt_required`
- [ ] Image row with `is_decorative = true` and no alt is accepted
- [ ] PDF row with no alt is accepted
- [ ] `image/gif` and a PDF stored in the `images` bucket are both rejected
- [ ] A path starting with a different school's id is rejected
- [ ] A 6 MB image row is rejected; a 4 MB one accepted
- [ ] A section editor (`lunch_a`) can insert a media row for their school; `outsider` cannot
- [ ] `uploaded_by` cannot be set to another user's id
- [ ] Direct `update` and `delete` on `media` by any authenticated user fail
- [ ] `school_storage_usage(school_a)` ignores school B's files
- [ ] `document_type_sections` has one row for every `document_type` value (test compares counts)
- [ ] `pnpm db:test` passes
