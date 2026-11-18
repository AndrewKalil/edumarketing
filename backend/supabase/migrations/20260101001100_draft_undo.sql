-- Ticket 18-draft-engine-rpcs (undo). Undo one change or restore to a point; nothing is hard-deleted.

-- Internal: the caller must own the draft and hold an active lock on the school.
create function assert_owner_holds_lock(p_draft uuid) returns void
language plpgsql stable security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft;
  if not found or d.owner_id <> auth.uid() then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if not exists (select 1 from edit_locks
                 where school_id = d.school_id and user_id = auth.uid()
                   and last_activity_at > now() - make_interval(mins => edit_lock_ttl_minutes())) then
    raise exception 'LOCKED' using errcode = 'P0001';
  end if;
end $$;

create function undo_change(p_change uuid) returns void
language plpgsql security definer set search_path = public as $$
declare c draft_changes; v_dependents int;
begin
  select * into c from draft_changes where id = p_change for update;
  if not found then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  perform assert_owner_holds_lock(c.draft_id);
  if c.state <> 'pending' then
    raise exception 'Change is not pending' using errcode = '22023';
  end if;
  select count(*) into v_dependents from change_dependencies cd
    join draft_changes d on d.id = cd.change_id
   where cd.depends_on_change_id = p_change and d.state = 'pending';
  if v_dependents > 0 then
    raise exception 'HAS_DEPENDENTS' using errcode = 'P0001', detail = v_dependents::text;
  end if;
  update draft_changes set state = 'undone' where id = p_change;
  update edit_locks set last_activity_at = now() where school_id = c.school_id;
end $$;

create function restore_to_change(p_change uuid) returns uuid[]
language plpgsql security definer set search_path = public as $$
declare c draft_changes; v_ids uuid[];
begin
  select * into c from draft_changes where id = p_change;
  if not found then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  perform assert_owner_holds_lock(c.draft_id);
  with undone as (
    update draft_changes set state = 'undone'
     where draft_id = c.draft_id and seq > c.seq and state = 'pending'
    returning id)
  select array_agg(id) into v_ids from undone;
  update edit_locks set last_activity_at = now() where school_id = c.school_id;
  return coalesce(v_ids, '{}');
end $$;

revoke all on function assert_owner_holds_lock(uuid), undo_change(uuid),
  restore_to_change(uuid) from public;
grant execute on function undo_change(uuid), restore_to_change(uuid) to authenticated;
