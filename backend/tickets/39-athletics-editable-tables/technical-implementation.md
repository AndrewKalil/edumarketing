# Backend ticket 39 — Technical implementation

## `20260101003900_athletics_editable_tables.sql`

```sql
-- Ticket 39-athletics-editable-tables. Register teams and honours with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('teams',   'section', 'athletics', 'id', false, true),
  ('honours', 'section', 'athletics', 'id', false, true);
```

## Types

```bash
pnpm db:reset
pnpm db:types
```

Never edit `backend/types/database.types.ts` by hand.

## Rules

- No tests for now (project override).
