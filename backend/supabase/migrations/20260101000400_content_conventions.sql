-- Ticket 04-content-conventions. Audit stamping, activity log, policy appliers.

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

-- Singleton tables (one row per school, keyed by school_id) log with row_id = school_id and no section.
create function log_singleton_activity() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_row    record := coalesce(new, old);
  v_action activity_action := case
    when tg_op = 'INSERT' then 'create'
    when tg_op = 'DELETE' then 'delete'
    else 'update' end;
begin
  insert into activity_log (school_id, user_id, section, action, table_name, row_id)
  values (v_row.school_id, current_actor(), null, v_action, tg_table_name, v_row.school_id);
  return v_row;
end $$;

-- Policy appliers: one explicit call per table, never a loop.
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

-- Child tables get no activity trigger: the parent row's entry is enough.
create function apply_child_policies(p_table regclass, p_section section_key)
returns void language plpgsql as $$
declare v_name text := (select relname from pg_class where oid = p_table);
begin
  execute format('alter table %s enable row level security', p_table);
  execute format('create policy %I on %s for select to authenticated using (is_member(school_id))',
                 v_name || '_member_read', p_table);
end $$;
