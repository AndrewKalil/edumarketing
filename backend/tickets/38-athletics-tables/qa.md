# QA — backend/38-athletics-tables

- [ ] `pnpm db:reset` applies all migrations and the seed with no errors
- [ ] `teams` and `honours` exist with RLS enabled
- [ ] A team with an empty name is rejected
- [ ] An honour with an empty year label or title is rejected
- [ ] A coach pointing at a student is rejected
- [ ] A coach pointing at another school's staff member is rejected
- [ ] A team with both `coach_person_id` and `coach_name` set is rejected at commit
- [ ] Setting `coach_name` and clearing `coach_person_id` in one transaction succeeds
- [ ] A team photo from another school is rejected
- [ ] An honour linked to another school's team is rejected
- [ ] A section editor with `athletics` can read both tables but cannot write them directly
- [ ] A user without the `athletics` section cannot read either table
- [ ] Seed teams and honours appear for the dev school
