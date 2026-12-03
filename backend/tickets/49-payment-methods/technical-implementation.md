# Technical implementation

## Migrations (`backend/supabase/migrations/`)

`20260101005600_payment_methods_table.sql`

```sql
-- Ticket 49-payment-methods. "How to pay" rows on the public Resources page.
-- Free text: '[Bank], account [number].'
create table payment_methods (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  title         text not null check (trim(title) <> ''),
  details       text not null check (trim(details) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on payment_methods (school_id, sort_order);
```

`20260101005700_payment_methods_policies.sql`

```sql
select apply_content_policies('payment_methods', 'admissions');
```

`20260101005800_payment_methods_editable.sql`

```sql
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('payment_methods', 'section', 'admissions', 'id', false, true);
```

`20260101005900_public_api_payment_methods.sql`

```sql
-- The view runs as its owner and bypasses RLS, so every visibility filter is written here.
create view public_api.payment_methods as
select x.id, x.school_id, s.slug as school_slug, x.title, x.details, x.sort_order
from payment_methods x join schools s on s.id = x.school_id and s.is_active
where x.archived_at is null;

grant select on public_api.payment_methods to anon, authenticated;
```

## Seed

New `backend/seed-assets/admissions/admissions.sql`, same shape as `about/about.sql`: a header comment naming the source, `begin`, delete Sunland rows, insert, `commit`. Sunland school id `10000000-0000-0000-0000-000000000001`; every row gets `published_at = now()`.

- `admission_steps`, `admission_dates`, `fees`, `required_documents`: copy ids, text and `sort_order` from `sunland-seed.json` → `admissions` (5, 4, 5 and 6 rows).
- `payment_methods`: three rows from `page_content` → `resources` / `payment` → `data.methods`, `sort_order` 0 to 2, `title` → `title`, `body` → `details`, with fixed uuids.
- Keep every `[placeholder]` exactly. Do not replace it with sample values.

`backend/supabase/config.toml`: add `"../seed-assets/admissions/admissions.sql"` to `[db.seed].sql_paths`.

## Types and docs

- `pnpm db:types`.
- `docs/schema.md` §2.9: add `payment_methods { id, title, text details }` beside `required_documents`.
