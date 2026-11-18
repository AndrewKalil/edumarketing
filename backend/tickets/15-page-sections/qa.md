# Ticket 15 — QA checklist

- [ ] `pnpm db:reset` applies `0015` without error
- [ ] `page_section_definitions` has exactly 39 rows after migration
- [ ] A section pointing at a non-existent `(page_key, section_key)` is rejected
- [ ] Setting `body_md` on a section whose definition has no body is rejected
- [ ] A 5th item on `home.quick_links` (max 4) fails at commit
- [ ] An item `url` on a section whose items have no URL is rejected
- [ ] CTA label without URL (and vice versa) is rejected
- [ ] Two rows for the same school/page/section are rejected
- [ ] Items with media from another school are rejected
- [ ] Tenant isolation and authenticated-write denial hold for both tables
- [ ] `pnpm db:test` passes
