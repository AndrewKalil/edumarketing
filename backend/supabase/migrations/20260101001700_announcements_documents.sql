-- Ticket 08-announcements-documents. Documents, announcements, default expiry, draft engine hooks.

create table documents (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  name            text not null check (trim(name) <> ''),
  description     text,
  type            document_type not null default 'other',
  grade           text,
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

create function assert_document_is_pdf() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from media where id = new.file_media_id and bucket = 'documents') then
    raise exception 'Documents must reference a PDF in the documents bucket' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger documents_file_is_pdf before insert or update on documents
  for each row execute function assert_document_is_pdf();

select apply_content_policies('documents', 'documents');
select apply_content_policies('announcements', 'announcements');

-- Draft engine hooks -------------------------------------------------------------------------

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('documents', 'section', 'documents', 'id', false, true),
  ('announcements', 'section', 'announcements', 'id', false, true);

-- The section that governs a change. The documents case maps the document type through
-- document_type_sections. p_value is the create object or the new field value, so a create
-- or a type change is authorised against the type it asks for.
drop function assert_can_change(uuid, text, uuid, text, change_op);
drop function resolve_target_section(uuid, text, uuid, text);

create function resolve_target_section(p_school uuid, p_table text, p_row_id uuid, p_field text,
                                       p_value jsonb default null)
returns section_key language plpgsql stable security definer set search_path = public as $$
declare v_type text; v_draft uuid;
begin
  if p_table <> 'documents' then
    return (select section from editable_tables where table_name = p_table);
  end if;
  if p_field = 'type' then
    v_type := p_value #>> '{}';
  elsif p_field is null and jsonb_typeof(p_value) = 'object' then
    v_type := p_value ->> 'type';
  else
    select id into v_draft from drafts
     where school_id = p_school and owner_id = auth.uid() and status = 'open';
    v_type := coalesce(
      (select new_value ->> 'type' from draft_changes
        where draft_id = v_draft and table_name = 'documents' and row_id = p_row_id
          and op = 'create' and state = 'pending' limit 1),
      case when v_draft is not null
           then effective_value(v_draft, 'documents', p_row_id, 'type') #>> '{}' end,
      live_value(p_school, 'documents', p_row_id, 'type') #>> '{}');
  end if;
  return (select section from document_type_sections
           where type = coalesce(v_type, 'other')::document_type);
end $$;

create function assert_can_change(p_school uuid, p_table text, p_row_id uuid, p_field text,
                                  p_op change_op, p_value jsonb default null)
returns void language plpgsql stable security definer set search_path = public as $$
declare t editable_tables; v_section section_key; v_old_type text;
begin
  select * into t from editable_tables where table_name = p_table;
  if not found then
    raise exception 'Table % is not editable', p_table using errcode = '42501';
  end if;
  if p_field is not null and (p_field = any (denylisted_fields(p_table))
     or not column_exists(p_table, p_field)) then
    raise exception 'Field %.% is not editable', p_table, p_field using errcode = '42501';
  end if;
  if exists (select 1 from editable_field_overrides
             where table_name = p_table and field = p_field and platform_only)
     and not is_platform_admin() then
    raise exception 'Only a platform admin can change %', p_field using errcode = '42501';
  end if;
  if p_op in ('archive', 'restore') and not t.has_archive then
    raise exception 'Table % cannot be archived', p_table using errcode = '22023';
  end if;
  if p_op <> 'update' and (t.key_column = 'school_id' or t.permission = 'any_editor') then
    raise exception 'Table % only allows field updates', p_table using errcode = '22023';
  end if;
  if t.key_column = 'school_id' and p_row_id <> p_school then
    raise exception 'Row does not belong to this school' using errcode = '42501';
  end if;
  case t.permission
    when 'admin' then
      if not can_publish(p_school) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
    when 'any_editor' then
      if not can_edit_any(p_school) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
    when 'section' then
      v_section := resolve_target_section(p_school, p_table, p_row_id, p_field, p_value);
      if not can_edit(p_school, v_section) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
      -- changing a document's type also needs the section it currently belongs to
      if p_table = 'documents' and p_field = 'type' then
        v_old_type := live_value(p_school, 'documents', p_row_id, 'type') #>> '{}';
        if v_old_type is not null and not can_edit(p_school,
             (select section from document_type_sections where type = v_old_type::document_type)) then
          raise exception 'FORBIDDEN' using errcode = '42501';
        end if;
      end if;
  end case;
  -- delete is only for rows archived in the effective view or created in this draft
  if p_op = 'delete' and t.has_archive then
    if not exists (
         select 1 from draft_changes dc join drafts d on d.id = dc.draft_id
          where d.school_id = p_school and d.owner_id = auth.uid() and d.status = 'open'
            and dc.table_name = p_table and dc.row_id = p_row_id
            and dc.op in ('create', 'archive') and dc.state = 'pending')
       and live_value(p_school, p_table, p_row_id, 'archived_at') is null then
      raise exception 'Only archived rows can be deleted' using errcode = '22023';
    end if;
  end if;
end $$;

-- record_change: as in 20260101001000_draft_record.sql, plus the announcement expiry branch.
create or replace function record_change(p_school uuid, p_op change_op, p_table text, p_row_id uuid,
                                         p_field text default null, p_value jsonb default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_draft uuid; v_current jsonb; v_base jsonb; v_id uuid; v_prev draft_changes;
begin
  p_value := nullif(p_value, 'null'::jsonb);               -- JSON null = SQL NULL
  perform assert_can_change(p_school, p_table, p_row_id, p_field, p_op, p_value);
  v_draft := open_draft_for_caller(p_school);
  perform acquire_edit_lock(p_school, v_draft);            -- raises LOCKED when someone else is editing
  perform assert_value_castable(p_table, p_field, p_value, p_op);

  v_current := effective_value(v_draft, p_table, p_row_id, p_field);
  if p_op = 'update' and v_current is not distinct from p_value then
    return null;                                           -- no-op blur
  end if;

  select * into v_prev from draft_changes
   where draft_id = v_draft and table_name = p_table and row_id = p_row_id
     and field is not distinct from p_field and state = 'pending'
   order by seq desc limit 1;
  v_base := case when found then v_prev.base_value
                 else live_value(p_school, p_table, p_row_id, p_field) end;

  insert into draft_changes (draft_id, school_id, seq, op, table_name, row_id, field,
                             old_value, base_value, new_value, created_by)
  values (v_draft, p_school, next_seq(v_draft), p_op, p_table, p_row_id, p_field,
          v_current, v_base, p_value, auth.uid())
  returning id into v_id;

  perform link_dependencies(v_id);
  update edit_locks set last_activity_at = now() where school_id = p_school;

  -- A new publish date with no expiry in the draft or live row gets the default expiry.
  if p_table = 'announcements' and p_op = 'update' and p_field = 'publish_at'
     and p_value is not null
     and effective_value(v_draft, 'announcements', p_row_id, 'expires_at') is null
     and not exists (select 1 from draft_changes
                      where draft_id = v_draft and table_name = 'announcements'
                        and row_id = p_row_id and op = 'create' and state = 'pending'
                        and new_value ? 'expires_at') then
    perform record_change(p_school, 'update', 'announcements', p_row_id, 'expires_at',
      to_jsonb((p_value #>> '{}')::timestamptz
               + make_interval(days => announcement_default_expiry_days())));
  end if;
  return v_id;
end $$;

revoke all on function resolve_target_section(uuid, text, uuid, text, jsonb),
  assert_can_change(uuid, text, uuid, text, change_op, jsonb) from public;
