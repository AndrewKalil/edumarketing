-- Ticket 56-announcement-subtitle-welcome. Public view carries subtitle and is_welcome.
-- New columns go last: create or replace view cannot reorder existing ones.

create or replace view public_api.announcements as
select a.id, a.school_id, s.slug as school_slug, a.slug, a.title, a.body_md, a.publish_at, a.expires_at,
       a.is_pinned, a.link_url,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position,
       d.name as attachment_name, f.path as attachment_path, f.size_bytes as attachment_size_bytes,
       a.subtitle, a.is_welcome
from announcements a
join schools s on s.id = a.school_id and s.is_active
left join media m on m.id = a.image_media_id
left join documents d on d.id = a.document_id and d.archived_at is null
left join media f on f.id = d.file_media_id
where a.archived_at is null
  and a.publish_at <= now()
  and (a.expires_at is null or a.expires_at > now());
