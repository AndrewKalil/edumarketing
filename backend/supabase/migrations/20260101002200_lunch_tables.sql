-- Ticket 09-lunch. Weekly menus: weeks -> days (Mon-Fri) -> items.
-- Days and items are children: no lifecycle of their own, they follow the week.

create table lunch_weeks (
  id                   uuid primary key default gen_random_uuid(),
  school_id            uuid not null references schools(id) on delete cascade,
  week_start           date not null,
  title                text,
  notes_md             text,
  copied_from_week_id  uuid references lunch_weeks(id) on delete set null,
  sort_order           int not null default 0,
  archived_at          timestamptz,
  published_at         timestamptz,
  created_at           timestamptz not null default now(),
  created_by           uuid references auth.users(id),
  updated_at           timestamptz not null default now(),
  updated_by           uuid references auth.users(id),
  unique (school_id, week_start),
  constraint week_starts_monday check (extract(isodow from week_start) = 1)
);

create table lunch_days (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  week_id       uuid not null references lunch_weeks(id) on delete cascade,
  weekday       smallint not null check (weekday between 1 and 5),
  is_no_lunch   boolean not null default false,
  note          text,
  unique (week_id, weekday)
);

create table lunch_items (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  day_id          uuid not null references lunch_days(id) on delete cascade,
  name            text not null check (trim(name) <> ''),
  description     text,
  kind            lunch_item_kind not null default 'main',
  is_special      boolean not null default false,
  price           numeric(8,2) check (price is null or price >= 0),
  dietary_tags    text[] not null default '{}',
  image_media_id  uuid references media(id) on delete set null,
  sort_order      int not null default 0
);
create index on lunch_days (week_id);
create index on lunch_items (day_id);
