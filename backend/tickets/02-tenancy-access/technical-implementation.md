# Ticket 02 — Technical implementation

## `0002_tenancy_access.sql`

```sql
create extension if not exists pgcrypto;

create table schools (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null,
  short_name  text not null,
  plan        school_plan not null default 'tier1',
  timezone    text not null default 'America/Nassau',
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table school_domains (
  hostname   text primary key check (hostname = lower(hostname)),
  school_id  uuid not null references schools(id) on delete cascade,
  is_primary boolean not null default false
);
-- at most one primary domain per school
create unique index school_domains_one_primary on school_domains (school_id) where is_primary;

create table profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  email      text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (user_id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name')
  on conflict (user_id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

create table platform_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table school_members (
  id         uuid primary key default gen_random_uuid(),
  school_id  uuid not null references schools(id) on delete cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  role       member_role not null default 'editor',
  is_active  boolean not null default true,
  created_at timestamptz not null default now(),
  unique (school_id, user_id)
);
create index on school_members (user_id) where is_active;

create table member_sections (
  member_id uuid not null references school_members(id) on delete cascade,
  section   section_key not null,
  primary key (member_id, section)
);

create table invitations (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null references schools(id) on delete cascade,
  email       text not null check (email = lower(email)),
  role        member_role not null,
  sections    section_key[] not null default '{}',
  invited_by  uuid not null references auth.users(id),
  expires_at  timestamptz not null default now() + interval '24 hours',
  accepted_at timestamptz,
  created_at  timestamptz not null default now(),
  constraint invitation_sections_match_role check (
    (role = 'section_editor' and cardinality(sections) > 0)
    or (role <> 'section_editor' and cardinality(sections) = 0))
);
create unique index invitations_one_pending on invitations (school_id, email) where accepted_at is null;
```

## Role/section consistency (deferred constraint trigger)
```sql
create function assert_member_sections() returns trigger
language plpgsql as $$
declare v_member uuid := coalesce(new.id, new.member_id);
        v_role member_role; v_count int;
begin
  select role into v_role from school_members where id = v_member;
  if v_role is null then return null; end if;      -- member deleted
  select count(*) into v_count from member_sections where member_id = v_member;
  if v_role = 'section_editor' and v_count = 0 then
    raise exception 'A section editor needs at least one section' using errcode = '23514';
  elsif v_role <> 'section_editor' and v_count > 0 then
    raise exception 'Only section editors can have sections' using errcode = '23514';
  end if;
  return null;
end $$;
create constraint trigger member_sections_consistent
  after insert or update on school_members
  deferrable initially deferred for each row execute function assert_member_sections();
create constraint trigger member_sections_consistent_rows
  after insert or delete or update on member_sections
  deferrable initially deferred for each row execute function assert_member_sections();
```

## Last active school admin cannot leave
```sql
create function protect_last_school_admin() returns trigger
language plpgsql as $$
begin
  if old.role = 'school_admin' and old.is_active
     and (tg_op = 'DELETE' or new.role <> 'school_admin' or not new.is_active)
     and not exists (select 1 from school_members
                     where school_id = old.school_id and role = 'school_admin'
                       and is_active and id <> old.id) then
    raise exception 'Every school needs at least one admin' using errcode = '23514';
  end if;
  return coalesce(new, old);
end $$;
create trigger last_admin_guard before update or delete on school_members
  for each row execute function protect_last_school_admin();
```
(Deleting a whole school cascades; guard with `pg_trigger_depth() = 1` if cascade deletes need to pass, and test it.)

## RLS (written after ticket 03 helpers exist: policies live in `0003`, tables here just enable RLS)
```sql
alter table schools enable row level security;
alter table school_domains enable row level security;
alter table profiles enable row level security;
alter table platform_admins enable row level security;
alter table school_members enable row level security;
alter table member_sections enable row level security;
alter table invitations enable row level security;
```
Policies are in ticket 03 so they can use the helper functions. Until then, RLS-with-no-policy means "deny all", which is the safe default.

## Tests
`0002_tenancy_access.test.sql` covers: profile auto-created on user insert; unique primary domain; `section_editor` without sections fails at commit; `editor` with a section fails; demoting the last admin fails; invitation constraint; one pending invitation per email.

## Implementation notes
- File: `20260101000200_tenancy_access.sql`.
- `assert_member_sections()` resolves the member id per table (`tg_table_name`) instead of `coalesce(new.id, new.member_id)`, which errors because each row type lacks the other field.
- `protect_last_school_admin()` returns early for cascade deletes (`tg_op = 'DELETE' and pg_trigger_depth() > 1`) so deleting a school or a user succeeds. Verified locally.
