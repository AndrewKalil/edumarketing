# Backend ticket 38 — Athletics tables

## Parent

`tickets/42-athletics-redesign`

## Why

The Athletics page needs `teams` and `honours`. The people half of backend ticket 10 shipped (migrations 3300–3500); teams and honours were left for this ticket.

## End state

- `teams`: name, groups text, coach (either a staff person or a typed name, never both at commit), photo, sort order, archive, publish stamps, audit columns.
- `honours`: year label, title, optional team link, sort order, archive, publish stamps, audit columns.
- A coach must be staff of the same school. A photo must belong to the same school. An honour's team must belong to the same school.
- Both tables use `apply_content_policies(<table>, 'athletics')`: everyone with the athletics section reads and drafts; live tables are written only by `publish_changes()`.
- `coach_either` is enforced at commit, not per statement, because swapping coaches is two draft changes that publish applies one at a time.

## Builds on

- `backend/tickets/10-people-athletics` (original SQL), migrations `20260101003300_people_tables.sql` and `20260101003400_people_policies.sql` (pattern for deferred constraint trigger and same-school guards)

## References

- `backend/tickets/10-people-athletics/technical-implementation.md`
- `docs/schema.md` §2.8
