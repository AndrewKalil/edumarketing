-- Ticket 46-public-api-parents. Terms, documents, uniforms and the current lunch week for visitors.

-- Views ----------------------------------------------------------------------------------------
-- Views run as their owner and bypass RLS, so every visibility filter is written here.
create view public_api.terms as
select t.id, t.school_id, s.slug as school_slug, y.label as school_year_label, y.is_current as is_current_year,
       t.name, t.starts_on, t.ends_on, t.midterm_note, t.sort_order
from terms t
join schools s on s.id = t.school_id and s.is_active
join school_years y on y.id = t.school_year_id and y.archived_at is null
where t.archived_at is null;

create view public_api.documents as
select d.id, d.school_id, s.slug as school_slug, d.name, d.description, d.type, d.grade,
       y.label as school_year_label, y.is_current as is_current_year, d.sort_order,
       f.path as file_path, f.size_bytes, f.mime_type
from documents d
join schools s on s.id = d.school_id and s.is_active
join media f on f.id = d.file_media_id
left join school_years y on y.id = d.school_year_id
where d.archived_at is null and d.type <> 'announcement_attachment';

create view public_api.uniform_groups as
select g.id, g.school_id, s.slug as school_slug, g.label, g.rules_md, g.sort_order
from uniform_groups g
join schools s on s.id = g.school_id and s.is_active
where g.archived_at is null;

create view public_api.uniform_options as
select o.id, o.school_id, s.slug as school_slug, o.group_id, o.caption, o.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from uniform_options o
join uniform_groups g on g.id = o.group_id and g.archived_at is null
join schools s on s.id = o.school_id and s.is_active
left join media m on m.id = o.image_media_id;

-- This week's lunch menu ------------------------------------------------------------------------
create function public_api.get_current_lunch_week(p_school_slug text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_school schools; v_today date; v_dow int; v_monday date; v_week lunch_weeks; v_label text;
begin
  select * into v_school from schools where slug = p_school_slug and is_active;
  if not found then return null; end if;
  v_today  := (now() at time zone v_school.timezone)::date;
  v_dow    := extract(isodow from v_today)::int;
  v_monday := v_today - (v_dow - 1);
  if v_dow >= 6 then
    select * into v_week from lunch_weeks
     where school_id = v_school.id and archived_at is null and week_start = v_monday + 7;
    v_label := 'next';
    if not found then
      select * into v_week from lunch_weeks
       where school_id = v_school.id and archived_at is null and week_start = v_monday;
      v_label := 'last';
    end if;
  else
    select * into v_week from lunch_weeks
     where school_id = v_school.id and archived_at is null and week_start = v_monday;
    v_label := 'current';
  end if;
  if v_week.id is null then return null; end if;

  return jsonb_build_object(
    'label', v_label,
    'week', jsonb_build_object('id', v_week.id, 'week_start', v_week.week_start,
                               'title', v_week.title, 'notes_md', v_week.notes_md),
    'days', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', d.id, 'weekday', d.weekday, 'is_no_lunch', d.is_no_lunch, 'note', d.note,
               'items', (
                 select coalesce(jsonb_agg(jsonb_build_object(
                          'id', i.id, 'name', i.name, 'description', i.description, 'kind', i.kind,
                          'is_special', i.is_special, 'price', i.price, 'dietary_tags', i.dietary_tags,
                          'image_path', m.path,
                          'image_alt', case when m.is_decorative then '' else m.alt_text end,
                          'image_position', m.focal_point) order by i.sort_order), '[]'::jsonb)
                 from lunch_items i left join media m on m.id = i.image_media_id
                 where i.day_id = d.id)) order by d.weekday), '[]'::jsonb)
      from lunch_days d where d.week_id = v_week.id));
end $$;

-- Grants ---------------------------------------------------------------------------------------
grant select on all tables in schema public_api to anon, authenticated;
grant execute on all functions in schema public_api to anon, authenticated;
