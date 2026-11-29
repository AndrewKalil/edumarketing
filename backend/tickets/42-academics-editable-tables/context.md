# Backend ticket 42 — Academics editable tables

## Parent

`tickets/45-academics-redesign`

## Why

The admin writes drafts through `record_change()`, which only accepts tables registered in `editable_tables`.

## End state

- `course_levels`, `course_subjects`, `timetable_slots` registered as `section` tables for section `academics`, with archive support.
- `course_cells` registered as a child table (no archive; it follows its subject and level).
- `backend/types/database.types.ts` regenerated (`pnpm db:types`).

## Builds on

- `backend/tickets/13-academics`
- `backend/tickets/41-admissions-editable-tables`; child-table precedent in `20260101002500_lunch_editable_tables.sql`

## Technical implementation

`backend/supabase/migrations/20260101004600_academics_editable_tables.sql`:

```sql
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('course_levels',   'section', 'academics', 'id', false, true),
  ('course_subjects', 'section', 'academics', 'id', false, true),
  ('course_cells',    'section', 'academics', 'id', true,  false),
  ('timetable_slots', 'section', 'academics', 'id', false, true);
```

## QA

- [ ] Migration applies after `pnpm db:reset`
- [ ] `database.types.ts` lists the four tables
- [ ] `record_change` accepts a `create` for `course_cells` with `subject_id`, `level_id`, `text`
