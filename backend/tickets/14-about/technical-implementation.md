# Ticket 14 — Technical implementation

## `0014_about.sql`

```sql
create table about_reasons (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  title text not null check (trim(title) <> ''),
  body_md text,
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table history_items (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  year_label text not null check (trim(year_label) <> ''),   -- '1987' or '[year to confirm]'
  body_md text not null check (trim(body_md) <> ''),
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table principles (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  title text not null check (trim(title) <> ''),
  body_md text not null check (trim(body_md) <> ''),
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

select apply_content_policies('about_reasons', 'about');
select apply_content_policies('history_items', 'about');
select apply_content_policies('principles', 'about');
```

## Tests
- Blank title/year/body rejected where required (`about_reasons.body_md` may be null)
- Placeholder year accepted
- Tenant isolation; authenticated writes denied; activity section `about`
