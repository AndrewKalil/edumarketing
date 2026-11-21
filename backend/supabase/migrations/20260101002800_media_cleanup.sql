-- Ticket 36-media-cleanup. Files of deleted or replaced documents are removed from Storage and from media.
-- SQL cannot delete the file itself (Storage blocks direct deletes), so the database queues what to clean and a
-- school admin's client removes the files with the Storage API, then calls finish_media_cleanup.

create table media_cleanup (
  media_id  uuid primary key references media(id) on delete cascade,
  school_id uuid not null references schools(id) on delete cascade,
  queued_at timestamptz not null default now()
);
-- No policies: only the security definer functions below read or write it.
alter table media_cleanup enable row level security;

-- True while anything still uses the file: a foreign key to media (any table, found from the catalogue so new
-- tables are covered), or a pending change of an open, submitted or conflicted draft.
create function media_is_referenced(p_media uuid) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare r record; v_found boolean;
begin
  for r in
    select c.conrelid::regclass as table_name, a.attname as column_name
    from pg_constraint c
    join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
    where c.contype = 'f'
      and c.confrelid = 'public.media'::regclass
      and c.conrelid <> 'public.media_cleanup'::regclass
  loop
    execute format('select exists (select 1 from %s where %I = $1)', r.table_name, r.column_name)
      into v_found using p_media;
    if v_found then return true; end if;
  end loop;

  return exists (
    select 1
    from draft_changes dc
    join drafts d on d.id = dc.draft_id
    where d.status in ('open', 'submitted', 'conflicted')
      and dc.state in ('pending', 'conflicted')
      and dc.new_value::text like '%' || p_media::text || '%');
end $$;
revoke all on function media_is_referenced(uuid) from public;

-- Queue the file a document stops using: its row was deleted, or its file was replaced.
create function queue_document_media_cleanup() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' or old.file_media_id is distinct from new.file_media_id then
    insert into media_cleanup (media_id, school_id) values (old.file_media_id, old.school_id)
    on conflict (media_id) do nothing;
  end if;
  return null;
end $$;

create trigger documents_media_cleanup
  after delete or update of file_media_id on documents
  for each row execute function queue_document_media_cleanup();

-- What the client still has to remove from Storage. Files that are in use again leave the queue.
create function media_cleanup_pending(p_school uuid)
returns table (media_id uuid, bucket media_bucket, path text)
language plpgsql security definer set search_path = public as $$
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;

  delete from media_cleanup q
  where q.school_id = p_school and media_is_referenced(q.media_id);

  return query
    select m.id, m.bucket, m.path
    from media_cleanup q
    join media m on m.id = q.media_id
    where q.school_id = p_school;
end $$;

-- Called after the client removed the files from Storage: deletes the media rows (and their queue rows).
create function finish_media_cleanup(p_school uuid, p_media uuid[]) returns int
language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;

  with gone as (
    delete from media m
    using media_cleanup q
    where q.media_id = m.id
      and q.school_id = p_school
      and m.id = any (p_media)
      and not media_is_referenced(m.id)
    returning m.id)
  select count(*) into v_count from gone;

  return v_count;
end $$;

revoke all on function media_cleanup_pending(uuid), finish_media_cleanup(uuid, uuid[]) from public;
grant execute on function media_cleanup_pending(uuid), finish_media_cleanup(uuid, uuid[]) to authenticated;
