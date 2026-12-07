-- Ticket 29-year-rollover-rpc. Starting a new school year as a reviewable draft.
-- Options arrive as one jsonb object (PostgREST passes composite types poorly):
--   { archive_students, archive_book_lists, copy_terms, make_current: boolean,
--     theme_text, theme_reference: text, hero_media_id: uuid }
-- Missing booleans count as false.

create function rollover_option(p_options jsonb, p_key text) returns boolean
language sql immutable as $$
  select coalesce((p_options ->> p_key)::boolean, false);
$$;

-- Step 2 of the wizard: what the rollover would touch, counted from live rows of the current year.
create function preview_school_year_rollover(p_school uuid, p_options jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_year uuid;
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  select id into v_year from school_years where school_id = p_school and is_current;
  return jsonb_build_object(
    'students', case when rollover_option(p_options, 'archive_students') then
      (select count(*) from people where school_id = p_school and category = 'student'
          and school_year_id = v_year and archived_at is null) else 0 end,
    'book_lists', case when rollover_option(p_options, 'archive_book_lists') then
      (select count(*) from documents where school_id = p_school and type = 'book_list'
          and school_year_id = v_year and archived_at is null) else 0 end,
    'terms', case when rollover_option(p_options, 'copy_terms') then
      (select count(*) from terms where school_id = p_school and school_year_id = v_year
          and archived_at is null) else 0 end);
end $$;

-- Records the whole rollover as one atomic group in the caller's draft. Returns the new year's id.
create function start_school_year_to_draft(p_school uuid, p_label text, p_starts_on date, p_ends_on date,
                                           p_options jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_new     uuid := gen_random_uuid();
  v_old     uuid;
  v_changes jsonb;
  r         record;
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  select id into v_old from school_years where school_id = p_school and is_current;

  -- First, not last: publish folds the new year's later `is_current` update into its insert, so the old
  -- year must already be cleared when the insert runs or the one-current-year unique index fires.
  v_changes := '[]'::jsonb;
  if rollover_option(p_options, 'make_current') and v_old is not null then
    v_changes := v_changes || jsonb_build_array(jsonb_build_object(
      'op', 'update', 'table', 'school_years', 'row_id', v_old,
      'field', 'is_current', 'value', 'false'::jsonb));
  end if;

  v_changes := v_changes || jsonb_build_array(jsonb_build_object(
    'op', 'create', 'table', 'school_years', 'row_id', v_new,
    'value', jsonb_strip_nulls(jsonb_build_object(
      'label', p_label, 'starts_on', p_starts_on, 'ends_on', p_ends_on, 'is_current', false,
      'theme_text', nullif(trim(p_options ->> 'theme_text'), ''),
      'theme_reference', nullif(trim(p_options ->> 'theme_reference'), ''),
      'hero_media_id', p_options ->> 'hero_media_id'))));

  if rollover_option(p_options, 'archive_students') then
    for r in select id from people
              where school_id = p_school and category = 'student' and school_year_id = v_old
                and archived_at is null
              order by sort_order, id loop
      v_changes := v_changes || jsonb_build_array(jsonb_build_object(
        'op', 'archive', 'table', 'people', 'row_id', r.id));
    end loop;
  end if;

  if rollover_option(p_options, 'archive_book_lists') then
    for r in select id from documents
              where school_id = p_school and type = 'book_list' and school_year_id = v_old
                and archived_at is null
              order by id loop
      v_changes := v_changes || jsonb_build_array(jsonb_build_object(
        'op', 'archive', 'table', 'documents', 'row_id', r.id));
    end loop;
  end if;

  if rollover_option(p_options, 'copy_terms') then
    for r in select name, midterm_note, sort_order from terms
              where school_id = p_school and school_year_id = v_old and archived_at is null
              order by sort_order, id loop
      v_changes := v_changes || jsonb_build_array(jsonb_build_object(
        'op', 'create', 'table', 'terms', 'row_id', gen_random_uuid(),
        'value', jsonb_build_object('school_year_id', v_new, 'name', r.name, 'sort_order', r.sort_order)));
    end loop;
  end if;

  if rollover_option(p_options, 'make_current') then
    v_changes := v_changes || jsonb_build_array(jsonb_build_object(
      'op', 'update', 'table', 'school_years', 'row_id', v_new,
      'field', 'is_current', 'value', 'true'::jsonb));
  end if;

  perform record_changes(p_school, v_changes);
  return v_new;
end $$;

revoke all on function rollover_option(jsonb, text), preview_school_year_rollover(uuid, jsonb),
  start_school_year_to_draft(uuid, text, date, date, jsonb) from public;
grant execute on function preview_school_year_rollover(uuid, jsonb),
  start_school_year_to_draft(uuid, text, date, date, jsonb) to authenticated;
