# Ticket 31 — QA checklist

- [x] As the platform admin, creating a school returns its id and creates profile, branding, year, domain
- [x] As a school admin, calling `create_school` is refused
- [x] Reusing a slug or hostname gives `SLUG_OR_DOMAIN_TAKEN` and creates nothing
- [x] The new school is visible through `public_api.schools` and hidden after `set_school_active(false)`
- [ ] A member of another school cannot see the new school's data
- [x] `set_school_active` requests a rebuild
- [x] `platform_school_overview()` returns no rows to a non-platform-admin
- [ ] `pnpm db:test` passes
