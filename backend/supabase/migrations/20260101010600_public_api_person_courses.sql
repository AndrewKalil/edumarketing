create view public_api.person_courses as
select pc.id, pc.school_id, s.slug as school_slug, pc.person_id, pc.course_id
from person_courses pc
join schools s on s.id = pc.school_id and s.is_active
join people p on p.id = pc.person_id and p.archived_at is null and p.show_on_site
join courses c on c.id = pc.course_id and c.archived_at is null and c.show_on_site
join course_categories k on k.id = c.category_id and k.archived_at is null;

grant select on public_api.person_courses to anon, authenticated;
