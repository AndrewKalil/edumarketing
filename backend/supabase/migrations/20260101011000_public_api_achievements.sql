-- Ticket 64-achievements. Public view of live achievements.

create view public_api.achievements as
select a.id, a.school_id, s.slug as school_slug, a.year_label, a.title, a.description, a.is_featured, a.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from achievements a
join schools s on s.id = a.school_id and s.is_active
left join media m on m.id = a.image_media_id
where a.archived_at is null;

grant select on public_api.achievements to anon, authenticated;
