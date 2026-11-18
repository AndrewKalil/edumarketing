# Ticket 02 — QA checklist

- [ ] `pnpm --filter @edumarketing/domain test` passes with 100% coverage on `src/visibility`
- [ ] Every case in `contracts/visibility-cases.json` runs in Vitest
- [ ] `pnpm gen:contracts` regenerates the pgTAP file and `git diff --exit-code` is clean
- [ ] `pnpm db:test` passes the generated contract test (TS and SQL agree)
- [ ] An all-day event dated yesterday in Nassau is past; dated today is not (checked across the UTC date boundary)
- [ ] A Saturday in Nassau picks next week's lunch when published, else this week with label `last`
- [ ] Changing one expected value in the JSON makes both Vitest and pgTAP fail
- [ ] No function reads `Date.now()` or `new Date()` without an injected `now`
- [ ] DST days (2026-11-01, 2027-03-14) behave identically in TS and SQL
