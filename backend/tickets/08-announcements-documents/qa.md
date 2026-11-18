# Ticket 08 — QA checklist

- [ ] `pnpm db:reset` applies `0008` without error
- [ ] Inserting an announcement without `expires_at` stores `publish_at + 30 days`
- [ ] Inserting with an explicit `expires_at` keeps it
- [ ] `expires_at <= publish_at` is rejected
- [ ] Moving `publish_at` on a defaulted announcement moves `expires_at` with it
- [ ] Moving `publish_at` on a hand-set expiry leaves `expires_at` alone
- [ ] Duplicate slug within a school is rejected; same slug in another school accepted
- [ ] Slug `Sports Day!` is rejected (must be lowercase-hyphen)
- [ ] A document pointing at an image-bucket media row is rejected
- [ ] A document pointing at another school's media is rejected
- [ ] An announcement attaching another school's document is rejected
- [ ] Authenticated users cannot write to either table directly
- [ ] The number 30 is identical in SQL and `packages/domain` (`ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS`)
- [ ] `pnpm db:test` passes
- [ ] `editable_tables` has rows for `documents` and `announcements`
- [ ] A section editor can create an `athletics_form` document and cannot create a `book_list` (`resolve_target_section`)
- [ ] Recording `publish_at` on an announcement also records the 30-day `expires_at` default
