# Ticket 29 — QA checklist

- [ ] `pnpm db:reset` applies `20260101007000` without error and `terms` accepts null dates
- [ ] A term with only `starts_on` set is rejected
- [x] `editor_a` calling `start_school_year_to_draft` is forbidden
- [x] `preview_school_year_rollover` counts match the seed (students of the current year, book lists, terms)
- [x] After `start_school_year_to_draft`, no live row has changed yet
- [x] The draft contains the year create plus the expected archive and term-copy changes
- [x] Undoing a single student archive keeps that student live after publish
- [x] After publish: new year is current, old year is not, only one current year exists
- [x] Copied terms have the same names and blank dates; staff, teams, uniforms and admissions are unchanged
- [x] Starting a year whose label already exists fails at publish with a clear message and nothing is published
- [ ] `pnpm db:test` passes
