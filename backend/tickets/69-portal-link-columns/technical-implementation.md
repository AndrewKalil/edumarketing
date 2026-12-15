# Technical implementation

New migration `backend/supabase/migrations/20260101011700_portal_links.sql` (check the next free number first):

```sql
alter table school_profiles
  add column parent_portal_url text check (parent_portal_url is null or parent_portal_url ~ '^https?://'),
  add column teacher_portal_url text check (teacher_portal_url is null or teacher_portal_url ~ '^https?://');
```

Next migration `20260101011800_public_api_portal_links.sql`: `create or replace view public_api.schools` with the exact body of `20260101010200`, plus `p.parent_portal_url, p.teacher_portal_url` appended after `p.athletics_requirements_md`. Keep `grant select` as is.

`backend/seed-assets/school/contact.sql`: add `parent_portal_url` and `teacher_portal_url` to the existing Sunland update, next to `phone`. Do not touch `seed.dev.sql` or other schools.

```
pnpm db:reset
pnpm db:types
```

Staging (see `docs/runbooks/first-staging-setup.md`), from `backend/` with the staging env loaded:

```
supabase.cmd db push --linked --dry-run     # show the two migrations, then:
supabase.cmd db push --linked --yes
supabase.cmd db query --linked -f ../seed-assets/school/contact.sql
```
The contact seed is an update, so it is safe to re-run; it must not overwrite a value staff already changed in the admin (`coalesce` on the existing column, or run it once).
