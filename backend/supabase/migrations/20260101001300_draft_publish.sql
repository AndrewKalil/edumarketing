-- Ticket 18-draft-engine-rpcs (publish). The only code that writes live tables.

-- Internal: apply one change. Table and column names come from the registry and are quoted.
create function apply_change(c draft_changes) returns void
language plpgsql security definer set search_path = public as $$
declare t editable_tables; v_key text; v_rows int; v_object jsonb; v_columns text;
begin
  select * into t from editable_tables where table_name = c.table_name;
  v_key := t.key_column;
  -- audit columns record the editor, not the publisher
  perform set_config('app.actor_id', c.created_by::text, true);
  case c.op
    when 'create' then
      -- denylisted keys are dropped; id and school_id come from the draft, never the client.
      -- Only the keys present are inserted, so column defaults still apply.
      v_object := (c.new_value - denylisted_fields(c.table_name))
                  || jsonb_build_object(v_key, c.row_id, 'school_id', c.school_id);
      select string_agg(quote_ident(k), ', ') into v_columns from jsonb_object_keys(v_object) k;
      execute format('insert into %1$I (%2$s) select %2$s from jsonb_populate_record(null::%1$I, $1)',
                     c.table_name, v_columns)
        using v_object;
    when 'update' then
      execute format('update %1$I set %2$I = (jsonb_populate_record(null::%1$I,
                        jsonb_build_object(%2$L, $1))).%2$I where %3$I = $2 and school_id = $3',
                     c.table_name, c.field, v_key)
        using c.new_value, c.row_id, c.school_id;
    when 'archive' then
      execute format('update %I set archived_at = now() where %I = $1 and school_id = $2',
                     c.table_name, v_key)
        using c.row_id, c.school_id;
    when 'restore' then
      execute format('update %I set archived_at = null where %I = $1 and school_id = $2',
                     c.table_name, v_key)
        using c.row_id, c.school_id;
    when 'delete' then
      execute format('delete from %I where %I = $1 and school_id = $2 and %s',
                     c.table_name, v_key,
                     case when t.has_archive then 'archived_at is not null' else 'true' end)
        using c.row_id, c.school_id;
  end case;
  get diagnostics v_rows = row_count;                    -- EXECUTE does not set FOUND
  perform set_config('app.actor_id', '', true);          -- later statements use auth.uid() again
  if v_rows = 0 and c.op <> 'create' then
    raise exception 'Row % in % no longer exists', c.row_id, c.table_name using errcode = 'P0002';
  end if;
end $$;

create function publish_changes(p_draft uuid, p_change_ids uuid[], p_dry_run boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d drafts; v_sel uuid[]; v_missing uuid[]; c draft_changes; v_version int;
        v_errors jsonb := '[]'::jsonb;
begin
  select * into d from drafts where id = p_draft for update;
  if not found or not can_publish(d.school_id) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if not ((d.status = 'open' and d.owner_id = auth.uid()) or d.status = 'submitted') then
    raise exception 'Draft cannot be published in state %', d.status using errcode = '22023';
  end if;

  select coalesce(array_agg(id), '{}') into v_sel from draft_changes
   where id = any (p_change_ids) and draft_id = p_draft and state = 'pending';
  if cardinality(v_sel) = 0 then
    raise exception 'Nothing selected to publish' using errcode = '22023';
  end if;

  -- 1. the selection must be closed under dependencies
  select array_agg(distinct dep) into v_missing from (
    select cd.depends_on_change_id dep from change_dependencies cd
    join draft_changes x on x.id = cd.depends_on_change_id
    where cd.change_id = any (v_sel) and x.state = 'pending' and x.id <> all (v_sel)) q;
  if v_missing is not null then
    raise exception 'DEPENDENCY_MISSING' using errcode = 'P0001', detail = to_jsonb(v_missing)::text;
  end if;

  -- 2. apply in order; a dry run collects every error, a real publish aborts on the first
  set constraints all deferred;
  for c in select * from draft_changes where id = any (v_sel) order by seq loop
    begin
      perform apply_change(c);
    exception when others then
      v_errors := v_errors || jsonb_build_object('change_id', c.id, 'table', c.table_name,
                  'row_id', c.row_id, 'field', c.field, 'code', sqlstate, 'message', sqlerrm);
      if not p_dry_run then raise; end if;
    end;
  end loop;

  -- 3. deferred constraints fire here so the failure is catchable
  begin
    set constraints all immediate;
  exception when others then
    v_errors := v_errors || jsonb_build_object('change_id', null, 'code', sqlstate,
                'message', sqlerrm);
    if not p_dry_run then raise; end if;
  end;

  if p_dry_run then
    -- never returns: P0DRY rolls back every write; validate_publish reads the message
    raise exception using errcode = 'P0DRY',
      message = jsonb_build_object('ok', jsonb_array_length(v_errors) = 0, 'errors', v_errors)::text;
  end if;

  select coalesce(max(version), 0) + 1 into v_version from site_versions
   where school_id = d.school_id;
  insert into site_versions (school_id, version, draft_id, published_by, change_count)
  values (d.school_id, v_version, p_draft, auth.uid(), cardinality(v_sel));
  update draft_changes set state = 'published', published_in = v_version where id = any (v_sel);
  update drafts set status = case when exists (select 1 from draft_changes
                                               where draft_id = p_draft and state = 'pending')
                                  then d.status else 'published' end,
                    updated_at = now()
   where id = p_draft;
  delete from edit_locks where draft_id = p_draft
    and exists (select 1 from drafts where id = p_draft and status = 'published');
  insert into activity_log (school_id, user_id, action, table_name, row_id, summary)
  values (d.school_id, auth.uid(), 'publish', 'drafts', p_draft,
          format('Published %s changes (version %s)', cardinality(v_sel), v_version));
  return jsonb_build_object('version', v_version, 'published', cardinality(v_sel),
                            'merge', merge_open_drafts(d.school_id, p_draft));
end $$;

-- Dry run: every write is rolled back by the P0DRY exception; only the JSON survives.
create function validate_publish(p_draft uuid, p_change_ids uuid[]) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform publish_changes(p_draft, p_change_ids, true);
  return jsonb_build_object('ok', true, 'errors', '[]'::jsonb);   -- unreachable: a dry run always raises
exception when sqlstate 'P0DRY' then
  return sqlerrm::jsonb;
end $$;

revoke all on function apply_change(draft_changes) from public;
revoke all on function publish_changes(uuid, uuid[], boolean), validate_publish(uuid, uuid[])
  from public;
grant execute on function publish_changes(uuid, uuid[], boolean), validate_publish(uuid, uuid[])
  to authenticated;
