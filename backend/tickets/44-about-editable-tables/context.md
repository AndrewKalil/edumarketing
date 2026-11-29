# Backend ticket 44 — About editable tables

## Parent

`tickets/46-about-redesign`

## Why

The admin writes drafts through `record_change()`, which only accepts tables registered in `editable_tables`.

## End state

- `about_reasons`, `history_items`, `principles` registered as `section` tables for section `about`, with archive support, none of them child tables.
- `backend/types/database.types.ts` regenerated (`pnpm db:types`).

## Builds on

- `backend/tickets/14-about`
- `backend/tickets/41-admissions-editable-tables`, `42-academics-editable-tables` (same registration)

## Technical implementation

`backend/supabase/migrations/20260101005100_about_editable_tables.sql`:

```sql
-- Ticket 44-about-editable-tables. Register the About tables with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('about_reasons', 'section', 'about', 'id', false, true),
  ('history_items', 'section', 'about', 'id', false, true),
  ('principles',    'section', 'about', 'id', false, true);
```

Then `pnpm db:types`. Never edit `database.types.ts` by hand.

## QA

- [ ] Migration applies after `pnpm db:reset`
- [ ] `database.types.ts` lists the three tables
- [ ] `record_change` accepts a `create` for `history_items` with `year_label` and `body_md`
- [ ] `record_change` accepts an update of `sort_order` on `principles`
- [ ] An archive of an `about_reasons` row is accepted and a restore undoes it
