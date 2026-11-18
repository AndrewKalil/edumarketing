# Ticket 12 — QA checklist

- [ ] `pnpm db:reset` applies `0012` without error
- [ ] Blank `title` / `label` / `date_text` / `level` / `amount_text` rejected
- [ ] `'[to be confirmed]'` accepted as a date or amount
- [ ] Tenant isolation: member of A cannot read B's rows in any of the four tables
- [ ] Authenticated writes denied on all four
- [ ] Each insert by a superuser writes an `activity_log` row with section `admissions`
- [ ] `pnpm db:test` passes
