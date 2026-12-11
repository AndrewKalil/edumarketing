# Backend 68 — Table grants for hosted projects

## Parent
`tickets/75-hosted-table-grants/context.md`

## Why
Hosted projects no longer auto-grant table privileges to the API roles. The admin fails with `permission denied for table school_members`, and the Edge Functions would fail the same way on their first `service_role` query.

## End state
- A signed-in user can `select` from `public` tables, filtered by RLS as before. A user cannot insert, update or delete directly.
- `service_role` can do everything on `public` tables and use sequences.
- `anon` has no privilege on `public` tables.
- Tables added by later migrations get the same privileges automatically.
- Applying the migration to local changes nothing visible (local already grants more).

## Builds on
All table migrations; `docs/runbooks/first-staging-setup.md`.
