# Ticket 06 — Technical implementation

## `0005_media.sql`

```sql
create function can_edit_any(p_school uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select is_platform_admin() or exists (
    select 1 from school_members m
    where m.school_id = p_school and m.user_id = auth.uid() and m.is_active);
$$;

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
```
`stamp_singleton()` is defined in ticket 05 (`0006`), a later migration. Keep `0005` self-contained: define `touch_updated_at()` here and use it for the `touch` trigger above.

```sql
create function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

-- Reused by every table with a *_media_id column (events, announcements, documents, lunch_items, people, teams, ...):
-- the referenced media must belong to the same school.
create function assert_same_school_media() returns trigger language plpgsql as $$
declare v_media uuid := (to_jsonb(new) ->> tg_argv[0])::uuid;
begin
  if v_media is not null and not exists
     (select 1 from media where id = v_media and school_id = new.school_id) then
    raise exception 'Media belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
```
Each later migration attaches it per table: `create trigger <table>_media_school before insert or update on <table> for each row execute function assert_same_school_media('<column>');`

## Document type → owning section
```sql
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
```
The draft engine uses this table to decide who may create a document of a given type (ticket 18).

## Storage usage
```sql
create function school_storage_usage(p_school uuid)
returns table (bytes_used bigint, bytes_limit bigint)
language sql stable security definer set search_path = public as $$
  select coalesce(sum(size_bytes), 0)::bigint, (1024 * 1024 * 1024)::bigint   -- 1 GB free plan; make configurable later
  from media where school_id = p_school and is_member(p_school);
$$;
```

## Tests (`0005_media.test.sql`)
- Image without alt and not decorative → rejected; decorative image without alt → accepted; PDF without alt → accepted
- `image/gif` rejected; PDF in the `images` bucket rejected
- Path whose first segment is another school's id → rejected
- 6 MB image → rejected; 9 MB PDF → accepted
- `lunch_a` (section editor) can insert media for school A, `outsider` cannot
- No role can `update` or `delete` media directly
- `school_storage_usage` sums only the caller's school

## Implementation notes
- File: `20260101000500_media.sql`. `touch_updated_at()` is defined before the table trigger that uses it.
- `can_edit_any` and `school_storage_usage` have execute revoked from public and granted to authenticated.
