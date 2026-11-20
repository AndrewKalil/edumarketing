-- Ticket 09-lunch. Copying a menu into the caller's draft. The copy is reviewable and undoable like any edit.
-- The source may be a published week or a week that only exists as a pending create in the caller's draft;
-- what is copied is the week as the caller sees it (live rows overlaid with their pending changes).

-- The caller's open draft for a school, or null when they have none yet. Never creates one.
create function lunch_caller_draft(p_school uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select id from drafts where school_id = p_school and owner_id = auth.uid() and status = 'open';
$$;

-- One row as the draft sees it: the base row with the caller's pending field updates applied in order.
create function lunch_effective_row(p_draft uuid, p_table text, p_row_id uuid, p_base jsonb) returns jsonb
language sql stable security definer set search_path = public as $$
  select p_base || coalesce((
    select jsonb_object_agg(c.field, coalesce(c.new_value, 'null'::jsonb) order by c.seq)
      from draft_changes c
     where c.draft_id = p_draft and c.table_name = p_table and c.row_id = p_row_id
       and c.op = 'update' and c.state = 'pending'), '{}'::jsonb);
$$;

-- Does a menu already exist for that Monday: published (even if archived, the Monday is taken) or pending
-- as a create in the caller's draft.
create function lunch_week_exists(p_school uuid, p_draft uuid, p_monday date) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from lunch_weeks where school_id = p_school and week_start = p_monday)
      or exists (select 1 from draft_changes c
                  where c.draft_id = p_draft and c.op = 'create' and c.table_name = 'lunch_weeks'
                    and c.state = 'pending' and (c.new_value ->> 'week_start')::date = p_monday);
$$;

-- The source week as the caller sees it, including its school_id. Raises when it is not found or not editable.
create function lunch_source_week(p_source uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_live lunch_weeks; v_school uuid; v_draft uuid; v_base jsonb;
begin
  select * into v_live from lunch_weeks where id = p_source;
  if found then
    v_school := v_live.school_id;
    v_base := to_jsonb(v_live);
  else
    select d.school_id, c.new_value || jsonb_build_object('id', c.row_id, 'school_id', d.school_id)
      into v_school, v_base
      from draft_changes c join drafts d on d.id = c.draft_id
     where c.row_id = p_source and c.op = 'create' and c.table_name = 'lunch_weeks'
       and c.state = 'pending' and d.owner_id = auth.uid() and d.status = 'open';
    if not found then
      raise exception 'That menu was not found' using errcode = 'P0002';
    end if;
  end if;
  if not can_edit(v_school, 'lunch') then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  v_draft := lunch_caller_draft(v_school);
  return lunch_effective_row(v_draft, 'lunch_weeks', p_source, v_base);
end $$;

-- The record_changes batch that copies the source week onto a Monday. Does not check that the Monday is free.
create function lunch_week_copy_changes(p_source_week jsonb, p_target_monday date) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_school   uuid := (p_source_week ->> 'school_id')::uuid;
  v_source   uuid := (p_source_week ->> 'id')::uuid;
  v_draft    uuid := lunch_caller_draft(v_school);
  v_new_week uuid := gen_random_uuid();
  v_changes  jsonb;
  v_weekday  int;
  v_day      jsonb;
  v_new_day  uuid;
  v_item     jsonb;
begin
  v_changes := jsonb_build_array(jsonb_build_object(
    'op', 'create', 'table', 'lunch_weeks', 'row_id', v_new_week,
    'value', jsonb_build_object(
      'week_start', p_target_monday,
      'title', p_source_week -> 'title',
      'notes_md', p_source_week -> 'notes_md',
      'copied_from_week_id', v_source)));

  for v_weekday in 1..5 loop
    -- Effective day for that weekday: live rows and the caller's pending creates, overlaid with pending updates.
    v_day := null;
    select lunch_effective_row(v_draft, 'lunch_days', e.id, e.base) into v_day
      from (
        select d.id, to_jsonb(d) as base from lunch_days d
         where d.week_id = v_source and d.weekday = v_weekday
        union all
        select c.row_id, c.new_value || jsonb_build_object('id', c.row_id)
          from draft_changes c
         where c.draft_id = v_draft and c.op = 'create' and c.table_name = 'lunch_days' and c.state = 'pending'
           and (c.new_value ->> 'week_id')::uuid = v_source and (c.new_value ->> 'weekday')::int = v_weekday
      ) e
     limit 1;

    v_new_day := gen_random_uuid();
    v_changes := v_changes || jsonb_build_array(jsonb_build_object(
      'op', 'create', 'table', 'lunch_days', 'row_id', v_new_day,
      'value', jsonb_build_object(
        'week_id', v_new_week,
        'weekday', v_weekday,
        'is_no_lunch', coalesce((v_day ->> 'is_no_lunch')::boolean, false),
        'note', v_day -> 'note')));

    if v_day is null then continue; end if;

    -- Items on that day as the caller sees them. An item created in the draft only carries the columns it was
    -- created with, so NOT NULL columns without a value here get the column's default. Candidates: the live items of the day, items the caller
    -- created, and live items with a pending update (they may have been moved here). Then filter on the
    -- effective day and drop anything with a pending delete.
    for v_item in
      select i.item
        from (
          select lunch_effective_row(v_draft, 'lunch_items', e.id, e.base) as item
            from (
              select li.id, to_jsonb(li) as base from lunch_items li
               where li.school_id = v_school
                 and (li.day_id = (v_day ->> 'id')::uuid
                      or li.id in (select c.row_id from draft_changes c
                                    where c.draft_id = v_draft and c.table_name = 'lunch_items'
                                      and c.op = 'update' and c.state = 'pending'))
              union all
              select c.row_id, c.new_value || jsonb_build_object('id', c.row_id)
                from draft_changes c
               where c.draft_id = v_draft and c.op = 'create' and c.table_name = 'lunch_items'
                 and c.state = 'pending'
            ) e
           where not exists (select 1 from draft_changes x
                              where x.draft_id = v_draft and x.table_name = 'lunch_items' and x.row_id = e.id
                                and x.op = 'delete' and x.state = 'pending')
        ) i
       where (i.item ->> 'day_id')::uuid = (v_day ->> 'id')::uuid
       order by coalesce((i.item ->> 'sort_order')::int, 0), i.item ->> 'name'
    loop
      v_changes := v_changes || jsonb_build_array(jsonb_build_object(
        'op', 'create', 'table', 'lunch_items', 'row_id', gen_random_uuid(),
        'value', jsonb_build_object(
          'day_id', v_new_day,
          'name', v_item -> 'name',
          'description', v_item -> 'description',
          'kind', coalesce(v_item -> 'kind', to_jsonb('main'::text)),
          'is_special', coalesce(v_item -> 'is_special', 'false'::jsonb),
          'price', v_item -> 'price',
          'dietary_tags', coalesce(v_item -> 'dietary_tags', '[]'::jsonb),
          'image_media_id', v_item -> 'image_media_id',
          'sort_order', coalesce(v_item -> 'sort_order', '0'::jsonb))));
    end loop;
  end loop;

  return v_changes;
end $$;

-- Copy one week onto a Monday. Returns the new week's id.
create function copy_lunch_week_to_draft(p_source uuid, p_target_monday date) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_week jsonb; v_school uuid; v_changes jsonb;
begin
  v_week := lunch_source_week(p_source);
  v_school := (v_week ->> 'school_id')::uuid;
  if extract(isodow from p_target_monday) <> 1 then
    raise exception 'The target date must be a Monday' using errcode = '23514';
  end if;
  if lunch_week_exists(v_school, lunch_caller_draft(v_school), p_target_monday) then
    raise exception 'A menu already exists for that week' using errcode = '23514';
  end if;
  v_changes := lunch_week_copy_changes(v_week, p_target_monday);
  perform record_changes(v_school, v_changes);
  return (v_changes -> 0 ->> 'row_id')::uuid;
end $$;

revoke all on function lunch_caller_draft(uuid), lunch_effective_row(uuid, text, uuid, jsonb),
  lunch_week_exists(uuid, uuid, date), lunch_source_week(uuid), lunch_week_copy_changes(jsonb, date),
  copy_lunch_week_to_draft(uuid, date) from public;
grant execute on function copy_lunch_week_to_draft(uuid, date) to authenticated;
