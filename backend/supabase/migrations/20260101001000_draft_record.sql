-- Ticket 18-draft-engine-rpcs (record). Authorising and recording one autosave as a draft change.

create function denylisted_fields(p_table text) returns text[]
language sql immutable as $$
  select array['id', 'school_id', 'created_at', 'created_by', 'updated_at', 'updated_by',
               'published_at', 'archived_at']
      || case when p_table = 'media'
              then array['uploaded_by', 'path', 'bucket', 'mime_type', 'size_bytes', 'width', 'height']
              else array[]::text[] end;
$$;

create function column_exists(p_table text, p_column text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from information_schema.columns
                 where table_schema = 'public' and table_name = p_table and column_name = p_column);
$$;

-- Which section governs a change. Ticket 08 replaces this to add the documents case.
create function resolve_target_section(p_school uuid, p_table text, p_row_id uuid, p_field text)
returns section_key language sql stable security definer set search_path = public as $$
  select section from editable_tables where table_name = p_table;
$$;

-- One place for every permission rule.
create function assert_can_change(p_school uuid, p_table text, p_row_id uuid, p_field text,
                                  p_op change_op)
returns void language plpgsql stable security definer set search_path = public as $$
declare t editable_tables; v_section section_key;
begin
  select * into t from editable_tables where table_name = p_table;
  if not found then
    raise exception 'Table % is not editable', p_table using errcode = '42501';
  end if;
  if p_field is not null and (p_field = any (denylisted_fields(p_table))
     or not column_exists(p_table, p_field)) then
    raise exception 'Field %.% is not editable', p_table, p_field using errcode = '42501';
  end if;
  if exists (select 1 from editable_field_overrides
             where table_name = p_table and field = p_field and platform_only)
     and not is_platform_admin() then
    raise exception 'Only a platform admin can change %', p_field using errcode = '42501';
  end if;
  if p_op in ('archive', 'restore') and not t.has_archive then
    raise exception 'Table % cannot be archived', p_table using errcode = '22023';
  end if;
  if p_op <> 'update' and (t.key_column = 'school_id' or t.permission = 'any_editor') then
    raise exception 'Table % only allows field updates', p_table using errcode = '22023';
  end if;
  if t.key_column = 'school_id' and p_row_id <> p_school then
    raise exception 'Row does not belong to this school' using errcode = '42501';
  end if;
  case t.permission
    when 'admin' then
      if not can_publish(p_school) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
    when 'any_editor' then
      if not can_edit_any(p_school) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
    when 'section' then
      v_section := resolve_target_section(p_school, p_table, p_row_id, p_field);
      if not can_edit(p_school, v_section) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
  end case;
end $$;

-- Cast check only: Postgres must accept the value for the column. No NOT NULL / CHECK here.
create function assert_value_castable(p_table text, p_field text, p_value jsonb, p_op change_op)
returns void language plpgsql stable security definer set search_path = public as $$
begin
  if p_op = 'update' then
    execute format('select jsonb_populate_record(null::%I, $1)', p_table)
      using jsonb_build_object(p_field, p_value);
  elsif p_op = 'create' then
    if p_value is null or jsonb_typeof(p_value) <> 'object' then
      raise exception 'A create needs an object value' using errcode = '22023';
    end if;
    execute format('select jsonb_populate_record(null::%I, $1)', p_table) using p_value;
  end if;
end $$;

create function next_seq(p_draft uuid) returns int
language plpgsql security definer set search_path = public as $$
declare v_seq int;
begin
  perform 1 from drafts where id = p_draft for update;   -- concurrent calls queue here
  select coalesce(max(seq), 0) + 1 into v_seq from draft_changes where draft_id = p_draft;
  return v_seq;
end $$;

-- The live value of one field, scoped to the school so another school's data never leaks.
create function live_value(p_school uuid, p_table text, p_row_id uuid, p_field text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_key text; v_result jsonb;
begin
  if p_field is null then return null; end if;
  select key_column into v_key from editable_tables where table_name = p_table;
  execute format('select to_jsonb(t) -> %L from %I t where %I = $1 and school_id = $2',
                 p_field, p_table, v_key)
    into v_result using p_row_id, p_school;
  return nullif(v_result, 'null'::jsonb);
end $$;

-- What the field holds from the draft's point of view: latest pending change, else live.
create function effective_value(p_draft uuid, p_table text, p_row_id uuid, p_field text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_change draft_changes; v_school uuid;
begin
  select school_id into v_school from drafts where id = p_draft;
  select * into v_change from draft_changes
   where draft_id = p_draft and table_name = p_table and row_id = p_row_id
     and field is not distinct from p_field and op = 'update' and state = 'pending'
   order by seq desc limit 1;
  if found then return v_change.new_value; end if;
  return live_value(v_school, p_table, p_row_id, p_field);
end $$;

create function link_dependencies(p_change uuid) returns void
language plpgsql security definer set search_path = public as $$
declare c draft_changes;
begin
  select * into c from draft_changes where id = p_change;
  insert into change_dependencies (change_id, depends_on_change_id)
  select c.id, d.id from draft_changes d
  where d.draft_id = c.draft_id and d.state = 'pending' and d.id <> c.id and d.seq < c.seq
    and (
      -- same field, earlier
      (d.table_name = c.table_name and d.row_id = c.row_id and d.field is not distinct from c.field)
      -- creation of this very row
      or (d.op = 'create' and d.table_name = c.table_name and d.row_id = c.row_id)
      -- creation of any row referenced inside this value
      or (d.op = 'create' and c.new_value is not null
          and c.new_value::text ilike '%' || d.row_id::text || '%'))
  on conflict do nothing;
end $$;

create function record_change(p_school uuid, p_op change_op, p_table text, p_row_id uuid,
                              p_field text default null, p_value jsonb default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_draft uuid; v_current jsonb; v_base jsonb; v_id uuid; v_prev draft_changes;
begin
  perform assert_can_change(p_school, p_table, p_row_id, p_field, p_op);
  v_draft := open_draft_for_caller(p_school);
  perform acquire_edit_lock(p_school, v_draft);            -- raises LOCKED when someone else is editing
  p_value := nullif(p_value, 'null'::jsonb);               -- JSON null = SQL NULL
  perform assert_value_castable(p_table, p_field, p_value, p_op);

  v_current := effective_value(v_draft, p_table, p_row_id, p_field);
  if p_op = 'update' and v_current is not distinct from p_value then
    return null;                                           -- no-op blur
  end if;

  select * into v_prev from draft_changes
   where draft_id = v_draft and table_name = p_table and row_id = p_row_id
     and field is not distinct from p_field and state = 'pending'
   order by seq desc limit 1;
  v_base := case when found then v_prev.base_value
                 else live_value(p_school, p_table, p_row_id, p_field) end;

  insert into draft_changes (draft_id, school_id, seq, op, table_name, row_id, field,
                             old_value, base_value, new_value, created_by)
  values (v_draft, p_school, next_seq(v_draft), p_op, p_table, p_row_id, p_field,
          v_current, v_base, p_value, auth.uid())
  returning id into v_id;

  perform link_dependencies(v_id);
  update edit_locks set last_activity_at = now() where school_id = p_school;
  return v_id;
end $$;

-- All-or-nothing group: [{op, table, row_id, field, value}, ...]
create function record_changes(p_school uuid, p_changes jsonb) returns uuid[]
language plpgsql security definer set search_path = public as $$
declare e jsonb; v_ids uuid[] := '{}'::uuid[];
begin
  for e in select * from jsonb_array_elements(p_changes) loop
    v_ids := array_append(v_ids, record_change(
      p_school, (e ->> 'op')::change_op, e ->> 'table', (e ->> 'row_id')::uuid,
      e ->> 'field', e -> 'value'));
  end loop;
  return v_ids;
end $$;

revoke all on function denylisted_fields(text), column_exists(text, text),
  resolve_target_section(uuid, text, uuid, text),
  assert_can_change(uuid, text, uuid, text, change_op),
  assert_value_castable(text, text, jsonb, change_op), next_seq(uuid),
  live_value(uuid, text, uuid, text), effective_value(uuid, text, uuid, text),
  link_dependencies(uuid), record_change(uuid, change_op, text, uuid, text, jsonb),
  record_changes(uuid, jsonb) from public;
grant execute on function record_change(uuid, change_op, text, uuid, text, jsonb),
  record_changes(uuid, jsonb) to authenticated;
