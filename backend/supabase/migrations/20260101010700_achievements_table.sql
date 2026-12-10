-- Ticket 64-achievements. Academic achievements shown on the public Achievements page.

create table achievements (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  year_label      text not null check (trim(year_label) <> ''),
  title           text not null check (trim(title) <> ''),
  description     text,
  image_media_id  uuid references media(id) on delete set null,
  is_featured     boolean not null default false,
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id)
);
create index on achievements (school_id, sort_order);
