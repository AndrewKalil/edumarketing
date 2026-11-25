# Backend ticket 39 — Athletics editable tables

## Parent

`tickets/42-athletics-redesign`

## Why

The admin writes drafts through `record_change()`, which only accepts tables registered in `editable_tables`. Teams and honours must be registered before the admin can edit them.

## End state

- `teams` and `honours` are registered as `section` tables for section `athletics`, with archive support.
- `backend/types/database.types.ts` is regenerated with both tables.
- Draft changes against both tables record, undo and publish.

## Builds on

- `backend/tickets/38-athletics-tables`
- `backend/tickets/37-people-editable-tables` (same pattern)

## References

- `backend/supabase/migrations/20260101003500_people_editable_tables.sql`
- `backend/tickets/17-drafts-tables/technical-implementation.md:147`
- `docs/schema.md` §2.11
