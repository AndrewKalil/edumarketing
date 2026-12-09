-- Ticket 54-gallery. Admin-managed photo categories. One category per photo.
create table gallery_categories (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  name          text not null check (trim(name) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on gallery_categories (school_id, sort_order);
create unique index gallery_categories_name on gallery_categories (school_id, lower(trim(name)))
  where archived_at is null;
