# Ticket 12 — Technical implementation

## `0012_admissions.sql`

All four tables share this shape; only the content columns differ.

```sql
create table admission_steps (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  title text not null check (trim(title) <> ''),
  body_md text,
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table admission_dates (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  label text not null check (trim(label) <> ''),
  date_text text not null check (trim(date_text) <> ''),      -- free text: '1 February', '[to be confirmed]'
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table fees (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  level text not null check (trim(level) <> ''),              -- 'Elementary'
  amount_text text not null check (trim(amount_text) <> ''),  -- '$4,200 per year'
  note text,
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table required_documents (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  label text not null check (trim(label) <> ''),
  note text,
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

select apply_content_policies('admission_steps', 'admissions');
select apply_content_policies('admission_dates', 'admissions');
select apply_content_policies('fees', 'admissions');
select apply_content_policies('required_documents', 'admissions');
```
(The repeated standard-column block is deliberate; it is greppable and `apply_content_policies` takes it from there. If you prefer, factor the block into a SQL template in the migration comment, but do not generate tables dynamically.)

## Tests
- Blank required text columns rejected for each table
- `date_text = '[to be confirmed]'` accepted
- Member of A cannot read B's rows; authenticated writes denied
- Activity rows carry section `admissions`
