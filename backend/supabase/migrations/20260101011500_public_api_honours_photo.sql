-- Ticket 67-honours-photo-featured. The public honours view also returns description, photo and featured.
-- New columns go at the end so create or replace keeps the existing ones in place.

create or replace view public_api.honours as
select h.id, h.school_id, s.slug as school_slug, h.year_label, h.title, t.id as team_id, t.name as team_name,
       h.sort_order,
       h.description, h.is_featured,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from honours h
join schools s on s.id = h.school_id and s.is_active
left join teams t on t.id = h.team_id and t.archived_at is null
left join media m on m.id = h.image_media_id
where h.archived_at is null;

grant select on public_api.honours to anon, authenticated;
