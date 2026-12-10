-- Ticket 59-retire-book-list-document. Postgres cannot drop an enum value, so document_type is
-- recreated without 'book_list'. Run after 20260101009800 (no row may still use the value).

delete from document_type_sections where type = 'book_list';

-- The only dependent object is this view; recreated below with an identical body.
drop view public_api.documents;

alter type document_type rename to document_type_old;
create type document_type as enum (
  'uniform_guide', 'application_form', 'medical_form', 'permission_form',
  'athletics_form', 'lunch_menu', 'calendar', 'handbook', 'announcement_attachment', 'other'
);

alter table documents alter column type drop default;
alter table documents alter column type type document_type using type::text::document_type;
alter table documents alter column type set default 'other';
alter table document_type_sections alter column type type document_type using type::text::document_type;

drop type document_type_old;

create view public_api.documents as
select d.id, d.school_id, s.slug as school_slug, d.name, d.description, d.type, d.grade,
       y.label as school_year_label, y.is_current as is_current_year, d.sort_order,
       f.path as file_path, f.size_bytes, f.mime_type
from documents d
join schools s on s.id = d.school_id and s.is_active
join media f on f.id = d.file_media_id
left join school_years y on y.id = d.school_year_id
where d.archived_at is null and d.type <> 'announcement_attachment'::document_type;

grant select on public_api.documents to anon, authenticated;
