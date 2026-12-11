# 75 — Table grants on hosted Supabase projects

## Summary
On the staging project the admin cannot read any table: `permission denied for table school_members` (42501) right after sign-in. The migrations never grant table privileges to the API roles; local Supabase hands them out by default, hosted projects created now do not. Add the grants in a migration so every hosted environment works the same as local.

## Why
Found on the first staging deploy (2026-12-11). On staging, `authenticated` and `service_role` hold only `REFERENCES`, `TRIGGER` and `TRUNCATE` on the 55 `public` tables, because the project's default privileges for tables created by `postgres` grant only `TRUNCATE`, `REFERENCES`, `TRIGGER` and `MAINTAIN`. The 29 `public_api` views are readable (they are granted explicitly), so the public site works. The admin (reads `public` tables directly) and the Edge Functions (`service_role`) do not. Production will fail the same way.

## Owner decisions
- Least privilege: `authenticated` gets `SELECT` only on `public` tables (the admin writes only through RPCs; RLS still filters every read). `anon` gets nothing on `public` tables (the site reads `public_api`).
- `service_role` gets full table privileges and sequence usage (Edge Functions read and write `messages`, `school_members` and others).
- Default privileges are set so tables created by later migrations behave the same, with no per-migration grants.

## Scope
In: one migration. Out: changing RLS, the `public_api` views, tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| todo | Backend | grants for `authenticated` and `service_role` | `backend/tickets/68-hosted-table-grants` |
