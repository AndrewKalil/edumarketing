# Backend ticket 41 — Admissions editable tables

## Parent

`tickets/44-admissions-redesign`

## Why

The admin writes drafts through `record_change()`, which only accepts tables registered in `editable_tables`. The four admissions tables must be registered before the admin can edit them.

## End state

- `admission_steps`, `admission_dates`, `fees`, `required_documents` registered as `section` tables for section `admissions`, with archive support.
- `backend/types/database.types.ts` regenerated with all four tables (`pnpm db:types`).

## Builds on

- `backend/tickets/12-admissions`
- `backend/tickets/39-athletics-editable-tables` (same pattern)

## Technical implementation

`backend/supabase/migrations/20260101004300_admissions_editable_tables.sql`:

```sql
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('admission_steps',    'section', 'admissions', 'id', false, true),
  ('admission_dates',    'section', 'admissions', 'id', false, true),
  ('fees',               'section', 'admissions', 'id', false, true),
  ('required_documents', 'section', 'admissions', 'id', false, true);
```

## QA

- [ ] Migration applies after `pnpm db:reset`
- [ ] `database.types.ts` lists the four tables
