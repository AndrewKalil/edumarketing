# Technical implementation

New file `backend/supabase/migrations/20260101010100_athletics_requirements.sql`:

```sql
alter table school_profiles
  add column show_athletics_requirements boolean not null default false,
  add column athletics_requirements_md text;
```

Same file or the next numbered one (one concern each: columns, then view): `20260101010200_public_api_athletics_requirements.sql` — `create or replace view public_api.schools` with the exact body of `20260101006100`, plus `p.show_athletics_requirements, p.athletics_requirements_md` appended after `p.bank_account_number`. Keep `grant select` as is.

```
pnpm db:reset
pnpm db:types
```
