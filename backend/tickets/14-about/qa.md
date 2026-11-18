# Ticket 14 — QA checklist

- [ ] `pnpm db:reset` applies `0014` without error
- [ ] Blank `title`, `year_label` or required `body_md` rejected
- [ ] `year_label = '[year to confirm]'` accepted
- [ ] `about_reasons` accepts a null `body_md`
- [ ] Tenant isolation holds on all three tables
- [ ] Authenticated writes denied on all three tables
- [ ] Superuser insert writes `activity_log` with section `about`
- [ ] `pnpm db:test` passes
