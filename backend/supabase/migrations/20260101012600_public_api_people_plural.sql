-- The public people view also says whether a card is for more than one person.
create or replace view public_api.people as
select p.id, p.school_id, s.slug as school_slug, p.category, p.role, p.display_title, p.honorific, p.full_name,
       p.gender, y.label as school_year_label, p.sort_order,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position,
       p.division_id, dv.name as division_name,
       p.bio_md, p.is_plural
from people p
join schools s on s.id = p.school_id and s.is_active
left join school_years y on y.id = p.school_year_id
left join media m on m.id = p.image_media_id
left join divisions dv on dv.id = p.division_id and dv.archived_at is null
where p.archived_at is null
  and p.show_on_site
  and (p.category = 'staff' or (p.consent_recorded_at is not null and y.is_current));
