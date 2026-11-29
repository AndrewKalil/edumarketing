# Ticket 14 — Technical implementation

> Rewritten for `tickets/46-about-redesign`. Supersedes the earlier text.

## `backend/supabase/migrations/20260101004900_about_tables.sql`

```sql
-- Ticket 14-about. The three ordered lists on the public About page.
-- year_label is free text on purpose: '1987', '[Year]'.

create table about_reasons (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  title         text not null check (trim(title) <> ''),
  body_md       text,
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on about_reasons (school_id, sort_order);

create table history_items (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  year_label    text not null check (trim(year_label) <> ''),
  body_md       text not null check (trim(body_md) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on history_items (school_id, sort_order);

create table principles (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  title         text not null check (trim(title) <> ''),
  body_md       text not null check (trim(body_md) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on principles (school_id, sort_order);
```

## `20260101005000_about_policies.sql`

```sql
select apply_content_policies('about_reasons', 'about');
select apply_content_policies('history_items', 'about');
select apply_content_policies('principles', 'about');
```

One explicit call per table, never a loop (`CLAUDE.md` backend rule 3).

## Seed: `backend/seed-assets/about/about.sql`

Same layout as `backend/seed-assets/academics/academics.sql`: `begin;`, delete this school's rows (`10000000-0000-0000-0000-000000000001`) from the three tables, insert, `commit;`.

- Rows come from `sunland-website-project/content/sunland-seed.json`: `about.reasons` (5), `about.history` (5), `about.principles` (3). Keep each row's `id`, `sort_order`, `title` / `year_label` and `body_md` exactly, including the `[Year]`, `[church name]` and `[How the school recovered.]` placeholders. No invented facts.
- Set `published_at = now()` on every row (the JSON marks them `published`), as the uniforms and lunch seeds do. The academics seed omits it; confirm which one the public site needs when `apps/web` reads these tables, and match it.
- Column map: JSON `year_label` → `year_label`, `body_md` → `body_md`. Do not copy the JSON `status` field; there is no such column.

## Not in this ticket

Registering the tables with `record_change` (backend 44) and regenerating types.

No tests (paused project-wide).
