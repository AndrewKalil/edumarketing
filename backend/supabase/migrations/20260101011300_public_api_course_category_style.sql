-- Appends icon and colour to the public view (create or replace may only add trailing columns).
create or replace view public_api.course_categories as
select c.id, c.school_id, s.slug as school_slug, c.name, c.sort_order, c.icon, c.colour
from course_categories c
join schools s on s.id = c.school_id and s.is_active
where c.archived_at is null;
