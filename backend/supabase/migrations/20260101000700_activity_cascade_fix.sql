-- Fix to 04-content-conventions: deleting a school cascades into its content tables,
-- whose activity triggers then insert activity_log rows for a school that no longer
-- exists (FK violation). Skip logging when the school row is already gone.

create or replace function log_activity() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_section section_key := tg_argv[0]::section_key;
  v_row     record := coalesce(new, old);
  v_action  activity_action;
begin
  if tg_op = 'DELETE' and not exists (select 1 from schools where id = v_row.school_id) then
    return v_row;
  end if;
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

create or replace function log_singleton_activity() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_row    record := coalesce(new, old);
  v_action activity_action := case
    when tg_op = 'INSERT' then 'create'
    when tg_op = 'DELETE' then 'delete'
    else 'update' end;
begin
  if tg_op = 'DELETE' and not exists (select 1 from schools where id = v_row.school_id) then
    return v_row;
  end if;
  insert into activity_log (school_id, user_id, section, action, table_name, row_id)
  values (v_row.school_id, current_actor(), null, v_action, tg_table_name, v_row.school_id);
  return v_row;
end $$;
