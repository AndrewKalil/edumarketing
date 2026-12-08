-- Ticket 52-academics-structure. What visitors may see of the academics structure.
-- Views run as their owner and bypass RLS, so every visibility filter is written here.

-- A child of a hidden division still appears here; the site drops rows whose parent is missing
-- (domain buildDivisionTree), so hiding a division hides its subtree.
create view public_api.divisions as
select d.id, d.school_id, s.slug as school_slug, d.parent_id, d.name, d.leader_title,
       p.id as leader_person_id,  -- null when the leader is hidden
       p.honorific as leader_honorific, p.full_name as leader_full_name, p.gender as leader_gender,
       d.description, d.sort_order,
       coalesce(om.path, pm.path) as image_path,
       case when coalesce(om.is_decorative, pm.is_decorative) then '' else coalesce(om.alt_text, pm.alt_text) end
         as image_alt,
       coalesce(om.focal_point, pm.focal_point) as image_position
from divisions d
join schools s on s.id = d.school_id and s.is_active
left join people p on p.id = d.leader_person_id and p.archived_at is null and p.show_on_site
left join media pm on pm.id = p.image_media_id
left join media om on om.id = d.image_media_id
where d.archived_at is null and d.show_on_site;

create view public_api.grades as
select g.id, g.school_id, s.slug as school_slug, g.division_id, g.title, g.description, g.sort_order,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from grades g
join schools s on s.id = g.school_id and s.is_active
join public_api.divisions d on d.id = g.division_id
left join media m on m.id = g.image_media_id
where g.archived_at is null and g.show_on_site;

-- A category with no visible course is still listed here; the site hides empty categories.
create view public_api.course_categories as
select c.id, c.school_id, s.slug as school_slug, c.name, c.sort_order
from course_categories c
join schools s on s.id = c.school_id and s.is_active
where c.archived_at is null;

create view public_api.courses as
select c.id, c.school_id, s.slug as school_slug, c.category_id, c.name, c.slug, c.description, c.sort_order,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from courses c
join schools s on s.id = c.school_id and s.is_active
join course_categories k on k.id = c.category_id and k.archived_at is null
left join media m on m.id = c.image_media_id
where c.archived_at is null and c.show_on_site;

create view public_api.course_grades as
select cg.id, cg.school_id, s.slug as school_slug, cg.course_id, cg.grade_id, cg.book_list,
       doc.name as curriculum_name, f.path as curriculum_path, f.mime_type as curriculum_mime_type
from course_grades cg
join schools s on s.id = cg.school_id and s.is_active
join public_api.courses c on c.id = cg.course_id
join public_api.grades g on g.id = cg.grade_id
left join documents doc on doc.id = cg.curriculum_document_id and doc.archived_at is null
left join media f on f.id = doc.file_media_id;

-- People gain their division row. Same definition as 20260101005300 plus the two columns at the end.
drop view public_api.people;
create view public_api.people as
select p.id, p.school_id, s.slug as school_slug, p.category, p.role, p.display_title, p.honorific, p.full_name,
       p.division, p.gender, y.label as school_year_label, p.sort_order,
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

grant select on all tables in schema public_api to anon, authenticated;
