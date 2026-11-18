# Ticket 10 — QA checklist

- [ ] `pnpm db:reset` applies `0010` without error
- [ ] Student with no `school_year_id` is rejected
- [ ] Student with role `teacher` is rejected; staff with role `prefect` is rejected
- [ ] Student without `consent_recorded_at` is rejected unless `archived_at` is set
- [ ] Consent recorded under `app.actor_id = X` stamps `consent_recorded_by = X`
- [ ] Team coach referencing a student is rejected
- [ ] Team with both `coach_person_id` and `coach_name` is rejected
- [ ] Honour referencing a team from another school is rejected
- [ ] Media from another school on a person/team is rejected
- [ ] Authenticated users, including `coach_a`, cannot write these tables directly
- [ ] `pnpm db:test` passes
