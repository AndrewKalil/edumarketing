-- Ticket 58-division-photo-columns. image_* is now the leader's photo only (About chart).
-- division_image_* is the division's own photo (Academics page). Same visibility filters as before.
create or replace view public_api.divisions as
select d.id, d.school_id, s.slug as school_slug, d.parent_id, d.name, d.leader_title,
       p.id as leader_person_id,  -- null when the leader is hidden
       p.honorific as leader_honorific, p.full_name as leader_full_name, p.gender as leader_gender,
       d.description, d.sort_order,
       pm.path as image_path,
       case when pm.is_decorative then '' else pm.alt_text end as image_alt,
       pm.focal_point as image_position,
       om.path as division_image_path,
       case when om.is_decorative then '' else om.alt_text end as division_image_alt,
       om.focal_point as division_image_position
from divisions d
join schools s on s.id = d.school_id and s.is_active
left join people p on p.id = d.leader_person_id and p.archived_at is null and p.show_on_site
left join media pm on pm.id = p.image_media_id
left join media om on om.id = d.image_media_id
where d.archived_at is null and d.show_on_site;
