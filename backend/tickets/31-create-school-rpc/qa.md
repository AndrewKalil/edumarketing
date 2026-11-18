# Ticket 31 — QA checklist

- [ ] As the platform admin, creating a school returns its id and creates profile, branding, year, domain
- [ ] As a school admin, calling `create_school` is refused
- [ ] Reusing a slug or hostname gives `SLUG_OR_DOMAIN_TAKEN` and creates nothing
- [ ] The new school is visible through `public_api.schools` and hidden after `set_school_active(false)`
- [ ] A member of another school cannot see the new school's data
- [ ] `pnpm db:test` passes
