# QA — backend/39-athletics-editable-tables

- [ ] `pnpm db:reset` applies the migration with no errors
- [ ] `editable_tables` has rows for `teams` and `honours` with section `athletics`
- [ ] `record_change` accepts a create on `teams` and on `honours` from a section editor with `athletics`
- [ ] `record_change` rejects a change on either table from a user without `athletics`
- [ ] Undo of a team change restores the previous value
- [ ] Publishing a draft with a coach swap (set `coach_name`, clear `coach_person_id`) succeeds
- [ ] Publishing a draft that leaves both coach fields set fails with the `coach_either` constraint
- [ ] `pnpm db:types` adds `teams` and `honours` to `backend/types/database.types.ts`
