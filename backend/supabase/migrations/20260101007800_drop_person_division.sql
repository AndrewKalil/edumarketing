-- Ticket 53-retire-course-grid. people.division_id (ticket 52) replaces the fixed division enum.

do $$
begin
  if exists (select 1 from draft_changes
             where state = 'pending' and table_name = 'people' and field = 'division') then
    raise exception 'Publish or discard pending changes to people.division before this migration';
  end if;
end $$;

-- A pending new person still carries the old key; publish would insert it into a missing column.
update draft_changes set new_value = new_value - 'division'
where state = 'pending' and table_name = 'people' and op = 'create' and new_value ? 'division';

-- Same definition as 20260101007600 without p.division.
drop view public_api.people;
create view public_api.people as
select p.id, p.school_id, s.slug as school_slug, p.category, p.role, p.display_title, p.honorific, p.full_name,
       p.gender, y.label as school_year_label, p.sort_order,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position,
       p.division_id, dv.name as division_name
from people p
join schools s on s.id = p.school_id and s.is_active
left join school_years y on y.id = p.school_year_id
left join media m on m.id = p.image_media_id
left join divisions dv on dv.id = p.division_id and dv.archived_at is null
where p.archived_at is null
  and p.show_on_site
  and (p.category = 'staff' or (p.consent_recorded_at is not null and y.is_current));

grant select on public_api.people to anon, authenticated;

alter table people drop column division;
drop type person_division;
