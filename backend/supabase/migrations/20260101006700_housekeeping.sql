-- Ticket 28-backups-and-keepalive. Scheduled cleanup so tables do not grow forever.
-- purge_old_messages() already exists (messages migration); this schedules it.

create function undone_change_retention_days() returns int language sql immutable as $$ select 30 $$;
create function orphan_media_grace_days() returns int language sql immutable as $$ select 7 $$;

create function purge_undone_changes() returns int
language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  delete from draft_changes c using drafts d
   where d.id = c.draft_id
     and d.status in ('published', 'discarded')
     and d.updated_at < now() - make_interval(days => undone_change_retention_days())
     and c.state in ('undone', 'dropped');
  get diagnostics v_count = row_count;
  return v_count;
end $$;
revoke all on function purge_undone_changes() from public, anon, authenticated;

-- Report only: nothing is deleted. media_is_referenced() checks every foreign key to media and pending draft changes.
create function orphan_media(p_school uuid default null)
returns table (media_id uuid, school_id uuid, path text, size_bytes bigint, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select m.id, m.school_id, m.path, m.size_bytes, m.created_at
  from media m
  where m.created_at < now() - make_interval(days => orphan_media_grace_days())
    and (p_school is null or m.school_id = p_school)
    and not exists (select 1 from media_cleanup q where q.media_id = m.id)
    and not media_is_referenced(m.id) $$;
revoke all on function orphan_media(uuid) from public, anon, authenticated;

select cron.schedule('purge-messages', '15 3 * * *', 'select purge_old_messages()');
select cron.schedule('purge-undone',   '30 3 * * *', 'select purge_undone_changes()');
