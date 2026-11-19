# Ticket 08 — Technical implementation

## `0008_announcements_documents.sql`

```sql
create table documents (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  name            text not null check (trim(name) <> ''),
  description     text,
  type            document_type not null default 'other',
  grade           text,                                   -- 'Pre-K', 'Grade 4'
  school_year_id  uuid references school_years(id) on delete set null,
  file_media_id   uuid not null references media(id) on delete restrict,
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id)
);
create index on documents (school_id, type);

create function announcement_default_expiry_days() returns int
language sql immutable as $$ select 30 $$;

create table announcements (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  slug            text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title           text not null check (trim(title) <> ''),
  body_md         text not null check (trim(body_md) <> ''),
  publish_at      timestamptz not null default now(),
  expires_at      timestamptz,
  is_pinned       boolean not null default false,
  image_media_id  uuid references media(id) on delete set null,
  link_url        text check (link_url is null or link_url ~ '^https?://'),
  document_id     uuid references documents(id) on delete set null,
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id),
  unique (school_id, slug),
  constraint announcement_expiry check (expires_at > publish_at)
);
create index on announcements (school_id, publish_at desc);

create function set_default_announcement_expiry() returns trigger
language plpgsql as $$
begin
  if new.expires_at is null
     or (tg_op = 'UPDATE' and new.publish_at is distinct from old.publish_at
         and old.expires_at is not distinct from new.expires_at
         and old.expires_at = old.publish_at + make_interval(days => announcement_default_expiry_days())) then
    new.expires_at := new.publish_at + make_interval(days => announcement_default_expiry_days());
  end if;
  return new;
end $$;
create trigger announcement_default_expiry before insert or update on announcements
  for each row execute function set_default_announcement_expiry();

create trigger documents_media_school before insert or update on documents
  for each row execute function assert_same_school_media('file_media_id');
create trigger announcements_media_school before insert or update on announcements
  for each row execute function assert_same_school_media('image_media_id');

-- A document attached to an announcement must belong to the same school
create function assert_announcement_document_school() returns trigger language plpgsql as $$
begin
  if new.document_id is not null and not exists
     (select 1 from documents where id = new.document_id and school_id = new.school_id) then
    raise exception 'Document belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger announcements_document_school before insert or update on announcements
  for each row execute function assert_announcement_document_school();

select apply_content_policies('documents', 'documents');
select apply_content_policies('announcements', 'announcements');
```
The second branch of the expiry trigger keeps a **defaulted** expiry in step if the publish date moves (moving "publish at" by a week moves the default expiry too), but never touches an expiry the editor set by hand. Verify with tests below.

## Document file must be a PDF
```sql
create function assert_document_is_pdf() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from media where id = new.file_media_id and bucket = 'documents') then
    raise exception 'Documents must reference a PDF in the documents bucket' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger documents_file_is_pdf before insert or update on documents
  for each row execute function assert_document_is_pdf();
```

## Tests (`0008_…test.sql`)
- Insert without `expires_at` → equals `publish_at + 30 days`
- Insert with explicit expiry → unchanged
- `expires_at <= publish_at` → rejected
- Update `publish_at` on a row with a defaulted expiry → expiry moves; on a row with a custom expiry → unchanged
- `announcement_default_expiry_days()` = 30 (and a TS test imports the same number from `packages/domain`)
- Duplicate slug in one school rejected, allowed across schools
- Document pointing at an image-bucket media rejected; at another school's media rejected
- Announcement attaching school B's document rejected

## Draft engine hooks (deferred from ticket 18)
Ticket 17 seeds only the four live tables, so this ticket's migration must also:
- Register the tables: `insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values ('documents', 'section', 'documents', 'id', false, true), ('announcements', 'section', 'announcements', 'id', false, true);`
- `create or replace function resolve_target_section(p_school uuid, p_table text, p_row_id uuid, p_field text) returns section_key` with the documents case: the effective `type` (pending `type` value in the caller's draft via `effective_value`, else the live row's, else the type in the pending `create`) mapped through `document_type_sections`; every other table keeps `select section from editable_tables`. `assert_can_change` also lets `can_edit(school, 'documents')` through for documents.
- `create or replace function record_change(...)` with the announcement branch: when the field is `publish_at` and the draft has no pending or live `expires_at`, record a second change `expires_at = publish_at + announcement_default_expiry_days()` as an explicit second insert. Copy the body from migration `20260101001000_draft_record.sql` and add the branch.
- Delete rule: `delete` requires the row archived in the effective view or created in this draft.

## As built (differences from the text above)
- `resolve_target_section` and `assert_can_change` gained a trailing `p_value jsonb default null`. Without it a **create** (no row yet) and a **type change** cannot be authorised against the type they ask for, so an athletics editor could never create an `athletics_form`. A type change also requires access to the section of the document's current type. `record_change` passes the value through.
- The delete rule is in `assert_can_change`: `delete` needs the row archived live, with a pending `archive` in my draft, or created in my draft (`Only archived rows can be deleted`, 22023).
- The announcement expiry branch of `record_change` skips a row whose pending `create` already carries `expires_at`. A create without `expires_at` leaves the default to the trigger, and the admin shows publish date + 30 days.
- Checked in SQL as the athletics coach: `athletics_form` create allowed; `handbook` create, type change to `handbook`, and announcement create forbidden.
