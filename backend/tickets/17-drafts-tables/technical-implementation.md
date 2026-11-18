# Ticket 17 — Technical implementation

## `20260101000800_drafts.sql`

```sql
create type draft_status as enum ('open', 'submitted', 'published', 'conflicted', 'discarded');
create type change_op    as enum ('create', 'update', 'archive', 'restore', 'delete');
create type change_state as enum ('pending', 'published', 'undone', 'conflicted', 'dropped');
create type permission_kind as enum ('section', 'admin', 'any_editor');

-- Constants mirrored in packages/domain (a test asserts equality)
create function edit_lock_ttl_minutes() returns int language sql immutable as $$ select 15 $$;

-- Allowlist of live tables the draft engine may write
create table editable_tables (
  table_name       text primary key,
  permission       permission_kind not null,
  section          section_key,
  key_column       text not null default 'id',
  is_child         boolean not null default false,
  has_archive      boolean not null default true,
  constraint section_when_section check ((permission = 'section') = (section is not null))
);
create table editable_field_overrides (
  table_name     text not null references editable_tables(table_name),
  field          text not null,
  platform_only  boolean not null default false,
  primary key (table_name, field)
);
alter table editable_tables enable row level security;
alter table editable_field_overrides enable row level security;
create policy et_read  on editable_tables for select to authenticated using (true);
create policy efo_read on editable_field_overrides for select to authenticated using (true);

create table drafts (
  id                uuid primary key default gen_random_uuid(),
  school_id         uuid not null references schools(id) on delete cascade,
  number            int not null,
  owner_id          uuid not null references auth.users(id),
  status            draft_status not null default 'open',
  submitted_at      timestamptz,
  review_note       text,
  -- submit_note text is added by backend ticket 33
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
```

## RLS (reads only; every write is an RPC from ticket 18)
```sql
alter table drafts              enable row level security;
alter table draft_changes       enable row level security;
alter table change_dependencies enable row level security;
alter table edit_locks          enable row level security;
alter table site_versions       enable row level security;

create policy drafts_read on drafts for select to authenticated
  using (owner_id = auth.uid() or can_publish(school_id));
create policy changes_read on draft_changes for select to authenticated using (
  exists (select 1 from drafts d where d.id = draft_id and (d.owner_id = auth.uid() or can_publish(d.school_id))));
create policy deps_read on change_dependencies for select to authenticated using (
  exists (select 1 from draft_changes c join drafts d on d.id = c.draft_id
          where c.id = change_id and (d.owner_id = auth.uid() or can_publish(d.school_id))));
create policy locks_read on edit_locks for select to authenticated using (is_member(school_id));
create policy versions_read on site_versions for select to authenticated using (is_member(school_id));
```

## Registry seed (explicit rows, one per table; no loops)
Only the four tables that exist today are seeded. Later tickets add their own rows (see "Rows added by later tickets").
```sql
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('school_profiles', 'admin',      null, 'school_id', false, false),
  ('school_branding', 'admin',      null, 'school_id', false, false),
  ('school_years',    'admin',      null, 'id',        false, true),
  ('media',           'any_editor', null, 'id',        false, false);

insert into editable_field_overrides values ('school_branding', 'theme_overrides', true);
```

### Rows added by later tickets
Each ticket adds its rows in its own migration, as explicit inserts:
```sql
-- 07-calendar
('terms',               'section', 'terms',         'id', false, true),
('events',              'section', 'events',        'id', false, true),
-- 08-announcements-documents (documents section resolved by resolve_target_section, see ticket 18)
('documents',           'section', 'documents',     'id', false, true),
('announcements',       'section', 'announcements', 'id', false, true),
-- 09-lunch
('lunch_weeks',         'section', 'lunch',         'id', false, true),
('lunch_days',          'section', 'lunch',         'id', true,  false),
('lunch_items',         'section', 'lunch',         'id', true,  false),
-- 10-people-athletics
('people',              'section', 'people',        'id', false, true),
('teams',               'section', 'athletics',     'id', false, true),
('honours',             'section', 'athletics',     'id', false, true),
-- 11-uniforms
('uniform_groups',      'section', 'uniforms',      'id', false, true),
('uniform_options',     'section', 'uniforms',      'id', true,  false),
-- 12-admissions
('admission_steps',     'section', 'admissions',    'id', false, true),
('admission_dates',     'section', 'admissions',    'id', false, true),
('fees',                'section', 'admissions',    'id', false, true),
('required_documents',  'section', 'admissions',    'id', false, true),
-- 13-academics
('course_levels',       'section', 'academics',     'id', false, true),
('course_subjects',     'section', 'academics',     'id', false, true),
('course_cells',        'section', 'academics',     'id', true,  false),
('timetable_slots',     'section', 'academics',     'id', false, true),
-- 14-about
('about_reasons',       'section', 'about',         'id', false, true),
('history_items',       'section', 'about',         'id', false, true),
('principles',          'section', 'about',         'id', false, true),
-- 15-page-sections
('page_sections',       'section', 'pages',         'id', false, true),
('page_section_items',  'section', 'pages',         'id', true,  false)
```
`media` is `has_archive = false`: media rows are never archived through drafts; alt text, `is_decorative` and `focal_point` are the editable fields. Orphan cleanup is a job (ticket 28).

## Denylist (hard-coded in the engine, ticket 18)
`id, school_id, created_at, created_by, updated_at, updated_by, published_at, archived_at` for every table, plus `uploaded_by, path, bucket, mime_type, size_bytes, width, height` for `media`. Changing a file means a new media row, never editing the old one.

## Tests
Paused (project `CLAUDE.md`). No pgTAP file. Checked by the smoke script in ticket 18 `qa.md`: second open draft per user rejected, `field_for_update` check, self-dependency rejected, RLS reads, direct writes denied, `edit_lock_ttl_minutes() = 15`.
