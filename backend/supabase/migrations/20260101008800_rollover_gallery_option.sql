-- Ticket 54-gallery. Year rollover decides what happens to gallery photos of the closing year.
-- New option: p_options.gallery = { "keep": [uuid], "evergreen": [uuid] }. Photos in neither list are left behind:
-- they leave the public site when the year stops being current.

-- Uuids in one list of the gallery option; rejects ids that are not live photos of this school.
create function rollover_gallery_ids(p_school uuid, p_options jsonb, p_list text) returns uuid[]
language plpgsql stable security definer set search_path = public as $$
declare v_ids uuid[];
begin
  select coalesce(array_agg(distinct (e #>> '{}')::uuid), '{}') into v_ids
  from jsonb_array_elements(coalesce(p_options -> 'gallery' -> p_list, '[]'::jsonb)) e;
  if exists (select 1 from unnest(v_ids) i
              where not exists (select 1 from gallery_photos
                                 where id = i and school_id = p_school and archived_at is null)) then
    raise exception 'Gallery photo belongs to another school' using errcode = '42501';
  end if;
  return v_ids;
end $$;

create or replace function preview_school_year_rollover(p_school uuid, p_options jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_year uuid; v_keep uuid[]; v_evergreen uuid[];
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  select id into v_year from school_years where school_id = p_school and is_current;
  v_keep := rollover_gallery_ids(p_school, p_options, 'keep');
  v_evergreen := rollover_gallery_ids(p_school, p_options, 'evergreen');
  return jsonb_build_object(
    'students', case when rollover_option(p_options, 'archive_students') then
      (select count(*) from people where school_id = p_school and category = 'student'
          and school_year_id = v_year and archived_at is null) else 0 end,
    'book_lists', case when rollover_option(p_options, 'archive_book_lists') then
      (select count(*) from documents where school_id = p_school and type = 'book_list'
          and school_year_id = v_year and archived_at is null) else 0 end,
    'terms', case when rollover_option(p_options, 'copy_terms') then
      (select count(*) from terms where school_id = p_school and school_year_id = v_year
          and archived_at is null) else 0 end,
    'gallery_keep', cardinality(v_keep),
    'gallery_evergreen', cardinality(v_evergreen),
    'gallery_left_behind', (select count(*) from gallery_photos
                             where school_id = p_school and school_year_id = v_year and archived_at is null
                               and id <> all (v_keep || v_evergreen)));
end $$;

create or replace function start_school_year_to_draft(p_school uuid, p_label text, p_starts_on date, p_ends_on date,
                                                      p_options jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_new     uuid := gen_random_uuid();
  v_old     uuid;
  v_changes jsonb;
  r         record;
  v_id      uuid;
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  select id into v_old from school_years where school_id = p_school and is_current;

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

  foreach v_id in array rollover_gallery_ids(p_school, p_options, 'keep') loop
    v_changes := v_changes || jsonb_build_array(jsonb_build_object(
      'op', 'update', 'table', 'gallery_photos', 'row_id', v_id,
      'field', 'school_year_id', 'value', to_jsonb(v_new)));
  end loop;
  foreach v_id in array rollover_gallery_ids(p_school, p_options, 'evergreen') loop
    v_changes := v_changes || jsonb_build_array(jsonb_build_object(
      'op', 'update', 'table', 'gallery_photos', 'row_id', v_id,
      'field', 'school_year_id', 'value', 'null'::jsonb));
  end loop;

  if rollover_option(p_options, 'make_current') then
    v_changes := v_changes || jsonb_build_array(jsonb_build_object(
      'op', 'update', 'table', 'school_years', 'row_id', v_new,
      'field', 'is_current', 'value', 'true'::jsonb));
  end if;

  perform record_changes(p_school, v_changes);
  return v_new;
end $$;

revoke all on function rollover_gallery_ids(uuid, jsonb, text) from public;
