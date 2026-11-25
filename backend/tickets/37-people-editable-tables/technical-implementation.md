# Backend ticket 37 — Technical implementation

## Migration

New file after the people migration from ticket 10, next free timestamp (e.g. `20260101003300_people_editable_tables.sql`). One concern, never edited after merge.

```sql
-- Ticket 37-people-editable-tables. Register people with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('people', 'section', 'people', 'id', false, true);
```

## Checks before writing it

- Confirm ticket 10's migration exists and its `people` columns: `category`, `role`, `gender`, `display_title`, `honorific`, `full_name`, `image_media_id`, `school_year_id`, `consent_recorded_at`, `consent_recorded_by`, `consent_note`, `show_on_site`, `sort_order`, `archived_at`.
- `sort_order` is part of draft changes (reorder writes it), same as `uniform_groups`.
- `consent_recorded_by` is set by ticket 10's trigger, not by the client. Confirm the draft engine's publish path still fires it (the trigger runs on the live-table write in `publish_changes()`).
- No dynamic policy SQL. The table's own policies come from ticket 10 via an explicit `apply_content_policies('people', 'people')` call.

## Commands

- `pnpm db:reset`
- `pnpm db:types` (never hand-edit `backend/types/database.types.ts`)
