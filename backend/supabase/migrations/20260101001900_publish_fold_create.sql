-- Publish folds a created row's later edits into its insert and skips superseded updates.
-- A draft "create" often carries only some columns (an empty title and text, say) and the person fills the
-- rest with later field updates. NOT NULL and CHECK constraints are immediate, so inserting the bare create
-- would fail before those updates run. Fold the latest selected update of each field into the insert.
-- Updates that point at another row created in this draft are not folded: that row may not exist yet at
-- the create's position, so they still apply afterwards in order.
-- An update that a later selected update of the same field replaces is skipped: the end state is the same,
-- and a superseded intermediate value (a typo fixed afterwards) must not fail the publish.

create function fold_updates_into_create(p_create draft_changes, p_selected uuid[]) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(q.field, q.new_value), '{}'::jsonb) from (
    select distinct on (u.field) u.field, u.new_value
    from draft_changes u
    where u.id = any (p_selected) and u.draft_id = p_create.draft_id
      and u.table_name = p_create.table_name and u.row_id = p_create.row_id
      and u.op = 'update' and u.seq > p_create.seq
      and not exists (select 1 from change_dependencies cd
                      join draft_changes d on d.id = cd.depends_on_change_id
                      where cd.change_id = u.id and d.op = 'create' and d.row_id <> u.row_id)
    order by u.field, u.seq desc) q
$$;
revoke all on function fold_updates_into_create(draft_changes, uuid[]) from public;

create or replace function publish_changes(p_draft uuid, p_change_ids uuid[], p_dry_run boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d drafts; v_sel uuid[]; v_missing uuid[]; c draft_changes; v_version int;
        v_errors jsonb := '[]'::jsonb; v_failed_creates text[] := '{}';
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
      -- the row's create failed: its later edits would only add "no longer exists" noise
      if c.op <> 'create' and (c.table_name || ':' || c.row_id) = any (v_failed_creates) then
        continue;
      end if;
      if c.op = 'update' and exists (
           select 1 from draft_changes later
            where later.id = any (v_sel) and later.draft_id = c.draft_id
              and later.table_name = c.table_name and later.row_id = c.row_id
              and later.op = 'update' and later.field = c.field and later.seq > c.seq) then
        continue;
      end if;
      if c.op = 'create' then
        c.new_value := c.new_value || fold_updates_into_create(c, v_sel);
      end if;
      perform apply_change(c);
    exception when others then
      if c.op = 'create' then
        v_failed_creates := array_append(v_failed_creates, c.table_name || ':' || c.row_id);
      end if;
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

