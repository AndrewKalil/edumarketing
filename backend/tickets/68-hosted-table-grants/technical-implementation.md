# Technical implementation

## Migration `backend/supabase/migrations/20260101011600_hosted_table_grants.sql`
```sql
-- Hosted projects do not grant table privileges to the API roles by default. RLS stays the gate.
grant select on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

-- Same for tables created by later migrations (the migration runner is the postgres role).
alter default privileges for role postgres in schema public grant select on tables to authenticated;
alter default privileges for role postgres in schema public grant all on tables to service_role;
alter default privileges for role postgres in schema public grant usage, select on sequences to service_role;
```
Notes:
- `anon` is not granted on `public` tables. The site reads `public_api` views, which are granted already.
- `grant select on all tables` also covers any view in `public`.
- Never edit this file after merge; fix forward.

## Apply
- Local: `pnpm db:reset` (or `supabase migration up`), then sign in to the admin.
- Staging: `backend\node_modules\.bin\supabase.cmd db push --linked --yes` from `backend/` with `backend/supabase/.env.staging` loaded.

## Check (staging)
```sql
select grantee, privilege_type from information_schema.role_table_grants
where table_schema='public' and table_name='school_members' and grantee in ('anon','authenticated','service_role');
```
Expect `authenticated: SELECT` and `service_role: all`, and no `anon` rows.
