-- Ticket 36-media-cleanup (follow-up). A row created and then deleted in the same publish never reaches the live
-- tables: skip all of its changes instead of failing on the delete (which needs an archived row), and queue the
-- files it uploaded for cleanup. Everything else in publish_changes is unchanged.

create or replace function publish_changes(p_draft uuid, p_change_ids uuid[], p_dry_run boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d drafts; v_sel uuid[]; v_missing uuid[]; c draft_changes; v_version int;
        v_errors jsonb := '[]'::jsonb; v_failed_creates text[] := '{}'; v_media text;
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
      -- created and deleted in this publish: the row never exists, so nothing is applied. A document's uploaded
      -- file will never be used, so it goes to the cleanup queue.
      if exists (select 1 from draft_changes x
                  where x.id = any (v_sel) and x.draft_id = c.draft_id and x.table_name = c.table_name
                    and x.row_id = c.row_id and x.op = 'delete')
         and exists (select 1 from draft_changes x
                      where x.id = any (v_sel) and x.draft_id = c.draft_id and x.table_name = c.table_name
                        and x.row_id = c.row_id and x.op = 'create') then
        if c.table_name = 'documents' and not p_dry_run then
          v_media := case when c.op = 'create' then c.new_value ->> 'file_media_id'
                          when c.op = 'update' and c.field = 'file_media_id' then c.new_value #>> '{}' end;
          if v_media ~ '^[0-9a-f-]{36}$' then
            insert into media_cleanup (media_id, school_id)
            select m.id, m.school_id from media m where m.id = v_media::uuid and m.school_id = c.school_id
            on conflict (media_id) do nothing;
          end if;
        end if;
        continue;
      end if;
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
