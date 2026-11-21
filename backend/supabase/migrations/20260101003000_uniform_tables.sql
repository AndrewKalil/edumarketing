-- Ticket 11-uniforms. Uniform guidance by grade group: groups -> captioned photo options.
-- Options are children: no lifecycle of their own, they follow the group.

create table uniform_groups (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  label         text not null check (trim(label) <> ''),
  rules_md      text,
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);

create table uniform_options (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  group_id        uuid not null references uniform_groups(id) on delete cascade,
  caption         text not null check (trim(caption) <> ''),
  image_media_id  uuid references media(id) on delete set null,
  sort_order      int not null default 0
);
create index on uniform_options (group_id, sort_order);
