# Ticket 29 — QA checklist

- [ ] `pnpm db:reset` applies `0025` without error and `terms` accepts null dates
- [ ] A term with only `starts_on` set is rejected
- [ ] `editor_a` calling `start_school_year_to_draft` is forbidden
- [ ] `preview_school_year_rollover` counts match the seed (students of the current year, book lists, terms)
- [ ] After `start_school_year_to_draft`, no live row has changed yet
- [ ] The draft contains the year create plus the expected archive and term-copy changes
- [ ] Undoing a single student archive keeps that student live after publish
- [ ] After publish: new year is current, old year is not, only one current year exists
- [ ] Copied terms have the same names and blank dates; staff, teams, uniforms and admissions are unchanged
- [ ] Starting a year whose label already exists fails at publish with a clear message and nothing is published
- [ ] `pnpm db:test` passes
