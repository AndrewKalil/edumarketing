-- Ticket 17-drafts-tables. Storage side of the draft engine: drafts, changes, locks, versions, registry.

create type draft_status    as enum ('open', 'submitted', 'published', 'conflicted', 'discarded');
create type change_op       as enum ('create', 'update', 'archive', 'restore', 'delete');
create type change_state    as enum ('pending', 'published', 'undone', 'conflicted', 'dropped');
create type permission_kind as enum ('section', 'admin', 'any_editor');

-- Constant mirrored in packages/domain (EDIT_LOCK_TTL_MINUTES)
create function edit_lock_ttl_minutes() returns int language sql immutable as $$ select 15 $$;

-- Allowlist of live tables the draft engine may write
create table editable_tables (
  table_name   text primary key,
  permission   permission_kind not null,
  section      section_key,
  key_column   text not null default 'id',
  is_child     boolean not null default false,
  has_archive  boolean not null default true,
  constraint section_when_section check ((permission = 'section') = (section is not null))
);
create table editable_field_overrides (
  table_name     text not null references editable_tables(table_name),
  field          text not null,
  platform_only  boolean not null default false,
  primary key (table_name, field)
);

create table drafts (
  id                uuid primary key default gen_random_uuid(),
  school_id         uuid not null references schools(id) on delete cascade,
  number            int not null,
  owner_id          uuid not null references auth.users(id),
  status            draft_status not null default 'open',
  submitted_at      timestamptz,
  review_note       text,
  lock_lost_reason  text check (lock_lost_reason in ('taken_over', 'expired')),
  base_version      int not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (school_id, number)
);
create unique index drafts_one_open_per_user on drafts (school_id, owner_id)
  where status in ('open', 'submitted', 'conflicted');

create table draft_changes (
  id            uuid primary key default gen_random_uuid(),
  draft_id      uuid not null references drafts(id) on delete cascade,
  school_id     uuid not null references schools(id) on delete cascade,
  seq           int not null,
  op            change_op not null,
  table_name    text not null references editable_tables(table_name),
  row_id        uuid not null,
  field         text,
  old_value     jsonb,
  base_value    jsonb,
  new_value     jsonb,
  state         change_state not null default 'pending',
  published_in  int,
  created_by    uuid not null references auth.users(id),
  created_at    timestamptz not null default now(),
  unique (draft_id, seq),
  constraint field_for_update check ((op = 'update') = (field is not null))
);
create index on draft_changes (draft_id, state, seq);
create index on draft_changes (draft_id, table_name, row_id);

create table change_dependencies (
  change_id             uuid not null references draft_changes(id) on delete cascade,
  depends_on_change_id  uuid not null references draft_changes(id) on delete cascade,
  primary key (change_id, depends_on_change_id),
  check (change_id <> depends_on_change_id)
);
create index on change_dependencies (depends_on_change_id);

create table edit_locks (
  school_id         uuid primary key references schools(id) on delete cascade,
  user_id           uuid not null references auth.users(id),
  draft_id          uuid not null references drafts(id) on delete cascade,
  acquired_at       timestamptz not null default now(),
  last_activity_at  timestamptz not null default now()
);

create table site_versions (
  school_id     uuid not null references schools(id) on delete cascade,
  version       int not null,
  draft_id      uuid not null references drafts(id),
  published_by  uuid not null references auth.users(id),
  published_at  timestamptz not null default now(),
  change_count  int not null,
  primary key (school_id, version)
);

-- RLS: reads only. Every write goes through the RPCs (security definer).
alter table editable_tables          enable row level security;
alter table editable_field_overrides enable row level security;
alter table drafts                   enable row level security;
alter table draft_changes            enable row level security;
alter table change_dependencies      enable row level security;
alter table edit_locks               enable row level security;
alter table site_versions            enable row level security;

create policy et_read  on editable_tables          for select to authenticated using (true);
create policy efo_read on editable_field_overrides for select to authenticated using (true);
create policy drafts_read on drafts for select to authenticated
  using (owner_id = auth.uid() or can_publish(school_id));
create policy changes_read on draft_changes for select to authenticated using (
  exists (select 1 from drafts d
          where d.id = draft_id and (d.owner_id = auth.uid() or can_publish(d.school_id))));
create policy deps_read on change_dependencies for select to authenticated using (
  exists (select 1 from draft_changes c join drafts d on d.id = c.draft_id
          where c.id = change_id and (d.owner_id = auth.uid() or can_publish(d.school_id))));
create policy locks_read    on edit_locks    for select to authenticated using (is_member(school_id));
create policy versions_read on site_versions for select to authenticated using (is_member(school_id));

-- Registry seed: the live tables only. Each content ticket adds its own rows.
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('school_profiles', 'admin',      null, 'school_id', false, false),
  ('school_branding', 'admin',      null, 'school_id', false, false),
  ('school_years',    'admin',      null, 'id',        false, true),
  ('media',           'any_editor', null, 'id',        false, false);

insert into editable_field_overrides (table_name, field, platform_only)
values ('school_branding', 'theme_overrides', true);
