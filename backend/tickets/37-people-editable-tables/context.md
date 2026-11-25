# Backend ticket 37 — People editable tables

## Parent

`tickets/41-people-redesign`

## Why

The admin writes drafts through `record_change()`, which only accepts tables listed in `editable_tables`. Backend ticket 10 creates `people` but, like Lunch and Uniforms, the registration is a separate migration (see `20260101002500_lunch_editable_tables.sql` and `20260101003200_uniform_editable_tables.sql`).

## End state

- `people` is registered with the draft engine: section `people`, permission `section`, key column `id`, not a child, archivable.
- `backend/types/database.types.ts` contains `people` (via `pnpm db:types`).
- The admin can create, update, archive and restore people through drafts, and publishing a student without consent fails with the constraint message the admin maps (ticket 57).

## Builds on

- `backend/tickets/10-people-athletics` (table must exist)
- `backend/tickets/17-drafts-tables`, `34-publish-fold-create`

## References

- `backend/supabase/migrations/20260101003200_uniform_editable_tables.sql`
- `docs/schema.md` §2.8, §2.11
