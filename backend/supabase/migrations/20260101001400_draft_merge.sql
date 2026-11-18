-- Ticket 18-draft-engine-rpcs (merge). Three-way check of other drafts after a publish.

-- Internal: does the live row still exist (school-scoped)?
create function live_row_exists(p_school uuid, p_table text, p_row_id uuid) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare v_key text; v_exists boolean;
begin
  select key_column into v_key from editable_tables where table_name = p_table;
  execute format('select exists (select 1 from %I where %I = $1 and school_id = $2)', p_table, v_key)
    into v_exists using p_row_id, p_school;
  return v_exists;
end $$;

-- Internal: what should happen to the latest pending change of one field/row.
-- Returns 'keep', 'dropped' or 'conflicted'.
create function merge_decision(p_change draft_changes) returns text
language plpgsql stable security definer set search_path = public as $$
declare v_exists boolean; v_live jsonb;
begin
  v_exists := live_row_exists(p_change.school_id, p_change.table_name, p_change.row_id);
  if p_change.op = 'create' then return 'keep'; end if;
  if not v_exists then
    return case when p_change.op = 'delete' then 'dropped' else 'conflicted' end;
  end if;
  if p_change.op <> 'update' then return 'keep'; end if;
  v_live := live_value(p_change.school_id, p_change.table_name, p_change.row_id, p_change.field);
  if v_live is not distinct from p_change.base_value then return 'keep'; end if;
  if v_live is not distinct from p_change.new_value then return 'dropped'; end if;
  return 'conflicted';
end $$;

create function merge_open_drafts(p_school uuid, p_published_draft uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c draft_changes; v_decision text; v_checked int := 0; v_dropped int := 0;
        v_conflicted uuid[] := '{}'::uuid[];
begin
  for c in
    select distinct on (x.draft_id, x.table_name, x.row_id, x.field, x.op) x.*
      from draft_changes x join drafts d on d.id = x.draft_id
     where d.school_id = p_school and d.id <> p_published_draft
       and d.status in ('open', 'submitted') and x.state = 'pending'
     order by x.draft_id, x.table_name, x.row_id, x.field, x.op, x.seq desc
  loop
    v_checked := v_checked + 1;
    v_decision := merge_decision(c);
    if v_decision = 'keep' then continue; end if;
    -- the decision applies to every pending change of the same field/row in that draft
    update draft_changes set state = v_decision::change_state
     where draft_id = c.draft_id and table_name = c.table_name and row_id = c.row_id
       and field is not distinct from c.field and op = c.op and state = 'pending';
    if v_decision = 'dropped' then
      v_dropped := v_dropped + 1;
    else
      update drafts set status = 'conflicted', review_note = null, updated_at = now()
       where id = c.draft_id;
      v_conflicted := array_append(v_conflicted, c.draft_id);
    end if;
  end loop;
  return jsonb_build_object('checked', v_checked, 'dropped', v_dropped,
                            'conflicted_drafts', (select coalesce(jsonb_agg(distinct u), '[]')
                                                  from unnest(v_conflicted) u));
end $$;

create function resolve_conflict(p_change uuid, p_choice text) returns void
language plpgsql security definer set search_path = public as $$
declare c draft_changes; d drafts;
begin
  select * into c from draft_changes where id = p_change for update;
  if not found or not can_publish(c.school_id) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if c.state <> 'conflicted' then
    raise exception 'Change is not in conflict' using errcode = '22023';
  end if;

  if p_choice = 'keep_mine' then
    if not live_row_exists(c.school_id, c.table_name, c.row_id) then
      raise exception 'Row no longer exists' using errcode = '22023';
    end if;
    update draft_changes
       set state = 'pending',
           base_value = live_value(c.school_id, c.table_name, c.row_id, c.field)
     where draft_id = c.draft_id and table_name = c.table_name and row_id = c.row_id
       and field is not distinct from c.field and op = c.op and state = 'conflicted';
  elsif p_choice = 'use_published' then
    update draft_changes set state = 'dropped'
     where draft_id = c.draft_id and table_name = c.table_name and row_id = c.row_id
       and field is not distinct from c.field and op = c.op and state = 'conflicted';
  else
    raise exception 'Unknown choice %', p_choice using errcode = '22023';
  end if;

  select * into d from drafts where id = c.draft_id;
  if d.status = 'conflicted'
     and not exists (select 1 from draft_changes where draft_id = d.id and state = 'conflicted') then
    update drafts set status = (case when d.submitted_at is not null
                                     then 'submitted' else 'open' end)::draft_status,
                      updated_at = now()
     where id = d.id;
  end if;
end $$;

revoke all on function live_row_exists(uuid, text, uuid), merge_decision(draft_changes),
  merge_open_drafts(uuid, uuid), resolve_conflict(uuid, text) from public;
grant execute on function resolve_conflict(uuid, text) to authenticated;
