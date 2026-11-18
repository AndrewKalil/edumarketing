# Ticket 04 — Technical implementation

## `0004_content_conventions.sql`

```sql
-- Who is acting? publish_changes() sets app.actor_id per applied change.
create function current_actor() returns uuid
language sql stable as $$
  select coalesce(nullif(current_setting('app.actor_id', true), '')::uuid, auth.uid());
$$;

create function stamp_audit_columns() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := current_actor();
  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, current_actor());
    new.published_at := coalesce(new.published_at, now());
  end if;
  return new;
end $$;
```
`published_at` here means "first went live" and is set on insert because rows only reach live tables when published.

## Policy appliers (one explicit call per table, never a loop)

```sql
create function apply_content_policies(p_table regclass, p_section section_key)
returns void language plpgsql as $$
declare v_name text := (select relname from pg_class where oid = p_table);
begin
  execute format('alter table %s enable row level security', p_table);
  execute format('create policy %I on %s for select to authenticated using (is_member(school_id))',
                 v_name || '_member_read', p_table);
  execute format('create trigger stamp before insert or update on %s
                  for each row execute function stamp_audit_columns()', p_table);
  execute format('create trigger activity after insert or update or delete on %s
                  for each row execute function log_activity(%L)', p_table, p_section::text);
end $$;

create function apply_child_policies(p_table regclass, p_section section_key)
returns void language plpgsql as $$
declare v_name text := (select relname from pg_class where oid = p_table);
begin
  execute format('alter table %s enable row level security', p_table);
  execute format('create policy %I on %s for select to authenticated using (is_member(school_id))',
                 v_name || '_member_read', p_table);
end $$;
```
Child tables get no activity trigger: the parent row's activity entry is enough ("Updated lunch week 16 Nov").

## `log_activity()`
Defined here as a function that inserts into `activity_log`; the **table** is created in ticket 16. To keep migrations ordered, either (a) create `log_activity()` in ticket 16's migration and have `apply_content_policies` reference it by name only (functions are resolved at trigger creation, so ticket 16 must precede the first `apply_content_policies` call), or (b) create `activity_log` here. **Decision: create the `activity_log` table and `log_activity()` in this migration**, and ticket 16 only adds `messages`. Update `docs/schema.md` §2.10 accordingly if you deviate.

```sql
create table activity_log (
  id          bigint generated always as identity primary key,
  school_id   uuid not null references schools(id) on delete cascade,
  user_id     uuid references auth.users(id),
  section     section_key,
  action      activity_action not null,
  table_name  text not null,
  row_id      uuid,
  summary     text,
  created_at  timestamptz not null default now()
);
create index on activity_log (school_id, created_at desc);
alter table activity_log enable row level security;
create policy activity_read on activity_log for select to authenticated using (
  is_platform_admin() or (is_member(school_id)
    and (section is null or can_edit(school_id, section)
         or has_role(school_id, array['school_admin','editor']::member_role[]))));

create function log_activity() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_section section_key := tg_argv[0]::section_key;
  v_row     record := coalesce(new, old);
  v_action  activity_action;
begin
  v_action := case
    when tg_op = 'INSERT' then 'create'
    when tg_op = 'DELETE' then 'delete'
    when old.archived_at is null and new.archived_at is not null then 'archive'
    when old.archived_at is not null and new.archived_at is null then 'unpublish'
    else 'update' end;
  insert into activity_log (school_id, user_id, section, action, table_name, row_id)
  values (v_row.school_id, current_actor(), v_section, v_action, tg_table_name, v_row.id);
  return v_row;
end $$;
```
`publish_changes()` additionally writes one summarising `publish` row per publish (ticket 18). Note: with no client write policies, the only writers are definer functions, so `log_activity` never runs as an unprivileged user.

## Test (`0004_content_conventions.test.sql`)
Create a throwaway table in the test transaction:
```sql
create table _conv (id uuid primary key default gen_random_uuid(), school_id uuid not null, sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz, created_at timestamptz not null default now(),
  created_by uuid, updated_at timestamptz not null default now(), updated_by uuid);
select apply_content_policies('_conv', 'events');
```
Assert: member can select own school's row, not other school's; authenticated insert is denied (no write policy); insert as `postgres` with `app.actor_id` set stamps `created_by` with that actor; an activity row is written with `section = 'events'` and the right action; archiving writes `archive`.

## Implementation notes
- File: `20260101000400_content_conventions.sql`, plus fix `20260101000700_activity_cascade_fix.sql`.
- Added `log_singleton_activity()` (row_id = school_id, section null) for singleton tables, used by `apply_singleton_policies` in ticket 05.
- Fix: deleting a school cascaded into the activity triggers, which then inserted `activity_log` rows for a school that no longer existed (FK violation). Both log functions now skip logging on DELETE when the school row is already gone.
