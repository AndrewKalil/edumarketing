-- Ticket 54-gallery. Gallery for visitors: live, unarchived, described photos of the current year or evergreen.
-- The views run as their owner and bypass RLS, so every visibility filter is written here.
create view public_api.gallery_categories as
select c.id, c.school_id, s.slug as school_slug, c.name, c.sort_order
from gallery_categories c join schools s on s.id = c.school_id and s.is_active
where c.archived_at is null and c.published_at is not null;

create view public_api.gallery_photos as
select p.id, p.school_id, s.slug as school_slug, p.title, p.caption, p.taken_on, p.category_id,
       p.school_year_id, p.sort_order, p.home_sort_order, (p.home_sort_order is not null) as is_pinned,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position, m.width, m.height
from gallery_photos p
join schools s on s.id = p.school_id and s.is_active
join media m on m.id = p.image_media_id and not m.alt_pending
left join school_years y on y.id = p.school_year_id
where p.archived_at is null and p.published_at is not null
  and (p.school_year_id is null or y.is_current);

grant select on public_api.gallery_categories, public_api.gallery_photos to anon, authenticated;
