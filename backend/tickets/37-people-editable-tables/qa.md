# QA — backend/37-people-editable-tables

- [ ] `pnpm db:reset` applies every migration with no error
- [ ] `pnpm db:types` output contains `people` and the diff touches only generated types
- [ ] `editable_tables` has one `people` row: section `people`, permission `section`, archivable, not a child
- [ ] A section editor with `people` access can record a create, update, archive and restore change for a person
- [ ] A section editor without `people` access is refused
- [ ] Publishing a draft student with no consent fails with the consent constraint message
- [ ] Publishing a draft student with consent sets `consent_recorded_by` to the person who recorded it
