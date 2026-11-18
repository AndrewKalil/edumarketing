-- Ticket 06-media. Media rows, same-school guard, document type mapping, storage usage.

create function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

create function can_edit_any(p_school uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select is_platform_admin() or exists (
    select 1 from school_members m
    where m.school_id = p_school and m.user_id = auth.uid() and m.is_active);
$$;
revoke all on function can_edit_any(uuid) from public;
grant execute on function can_edit_any(uuid) to authenticated;

create table media (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  bucket        media_bucket not null,
  path          text not null unique,
  mime_type     text not null,
  size_bytes    bigint not null check (size_bytes > 0),
  width         int check (width is null or width > 0),
  height        int check (height is null or height > 0),
  alt_text      text,
  is_decorative boolean not null default false,
  focal_point   text check (focal_point is null or focal_point ~ '^(center|left|right)? ?(top|center|bottom|[0-9]{1,3}%)?( [0-9]{1,3}%)?$'),
  uploaded_by   uuid not null default auth.uid() references auth.users(id),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint media_path_in_school check (split_part(path, '/', 1) = school_id::text),
  constraint media_bucket_mime check (
    (bucket = 'images'    and mime_type in ('image/webp','image/jpeg','image/png'))
 or (bucket = 'documents' and mime_type = 'application/pdf')),
  constraint media_size check (
    (bucket = 'images' and size_bytes <= 5 * 1024 * 1024)
 or (bucket = 'documents' and size_bytes <= 10 * 1024 * 1024)),
  constraint media_alt_required check (
    bucket = 'documents' or is_decorative or coalesce(trim(alt_text), '') <> '')
);
create index on media (school_id, created_at desc);

alter table media enable row level security;
create policy media_read   on media for select to authenticated using (is_member(school_id));
create policy media_insert on media for insert to authenticated
  with check (can_edit_any(school_id) and uploaded_by = auth.uid());
-- no update/delete policy: alt text/focal point change via drafts; deletes via publish or cleanup job

create trigger touch before update on media for each row execute function touch_updated_at();

-- Reused by every table with a *_media_id column: the referenced media must belong to the same school.
-- Each later migration attaches it per table:
--   create trigger <table>_media_school before insert or update on <table>
--   for each row execute function assert_same_school_media('<column>');
create function assert_same_school_media() returns trigger language plpgsql as $$
declare v_media uuid := (to_jsonb(new) ->> tg_argv[0])::uuid;
begin
  if v_media is not null and not exists
     (select 1 from media where id = v_media and school_id = new.school_id) then
    raise exception 'Media belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;

-- Document type -> owning section
create table document_type_sections (
  type    document_type primary key,
  section section_key not null
);
insert into document_type_sections values
  ('lunch_menu', 'lunch'), ('athletics_form', 'athletics'), ('uniform_guide', 'uniforms'),
  ('application_form', 'admissions'), ('calendar', 'events'), ('announcement_attachment', 'announcements'),
  ('book_list', 'documents'), ('medical_form', 'documents'), ('permission_form', 'documents'),
  ('handbook', 'documents'), ('other', 'documents');
alter table document_type_sections enable row level security;
create policy dts_read on document_type_sections for select to authenticated using (true);

create function school_storage_usage(p_school uuid)
returns table (bytes_used bigint, bytes_limit bigint)
language sql stable security definer set search_path = public as $$
  select coalesce(sum(size_bytes), 0)::bigint, (1024 * 1024 * 1024)::bigint   -- 1 GB free plan
  from media where school_id = p_school and is_member(p_school);
$$;
revoke all on function school_storage_usage(uuid) from public;
grant execute on function school_storage_usage(uuid) to authenticated;
