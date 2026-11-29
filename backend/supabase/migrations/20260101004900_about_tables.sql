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
