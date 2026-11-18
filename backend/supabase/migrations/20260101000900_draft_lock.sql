-- Ticket 18-draft-engine-rpcs (lock). One editing lock per school, 15 minutes of inactivity.

-- Internal: the caller's open draft, created on first use.
create function open_draft_for_caller(p_school uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if not can_edit_any(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  select id into v_id from drafts
   where school_id = p_school and owner_id = auth.uid() and status = 'open';
  if v_id is not null then return v_id; end if;

  perform 1 from schools where id = p_school for update;   -- serialises numbering
  insert into drafts (school_id, number, owner_id, base_version)
  values (
    p_school,
    (select coalesce(max(number), 0) + 1 from drafts where school_id = p_school),
    auth.uid(),
    (select coalesce(max(version), 0) from site_versions where school_id = p_school))
  returning id into v_id;
  return v_id;
end $$;

-- Internal: take the lock for the caller or raise LOCKED.
create function acquire_edit_lock(p_school uuid, p_draft uuid) returns void
language plpgsql security definer set search_path = public as $$
declare v_lock edit_locks;
begin
  select * into v_lock from edit_locks where school_id = p_school for update;
  if found and v_lock.user_id <> auth.uid()
     and v_lock.last_activity_at > now() - make_interval(mins => edit_lock_ttl_minutes()) then
    raise exception 'LOCKED' using errcode = 'P0001',
      detail = jsonb_build_object(
        'user_id', v_lock.user_id,
        'expires_at', v_lock.last_activity_at + make_interval(mins => edit_lock_ttl_minutes()))::text;
  end if;
  if found and v_lock.user_id <> auth.uid() then
    update drafts set lock_lost_reason = 'expired'
     where id = v_lock.draft_id and status = 'open';
  end if;

  insert into edit_locks (school_id, user_id, draft_id) values (p_school, auth.uid(), p_draft)
  on conflict (school_id) do update
    set user_id = excluded.user_id,
        draft_id = excluded.draft_id,
        acquired_at = case when edit_locks.user_id = excluded.user_id
                           then edit_locks.acquired_at else now() end,
        last_activity_at = now();
  update drafts set lock_lost_reason = null where id = p_draft;
end $$;

create function take_over_lock(p_school uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_draft uuid;
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  update drafts set lock_lost_reason = 'taken_over'
   where id = (select draft_id from edit_locks where school_id = p_school)
     and owner_id <> auth.uid();
  delete from edit_locks where school_id = p_school;
  v_draft := open_draft_for_caller(p_school);
  perform acquire_edit_lock(p_school, v_draft);
  return v_draft;
end $$;

create function release_lock(p_school uuid) returns void
language sql security definer set search_path = public as $$
  delete from edit_locks where school_id = p_school and user_id = auth.uid();
$$;

create function get_lock_status(p_school uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'held_by', l.user_id,
    'held_by_name', p.full_name,
    'expires_at', l.last_activity_at + make_interval(mins => edit_lock_ttl_minutes()),
    'is_active', l.last_activity_at > now() - make_interval(mins => edit_lock_ttl_minutes()),
    'is_mine', l.user_id = auth.uid(),
    'lost_reason', (select d.lock_lost_reason from drafts d
                    where d.school_id = p_school and d.owner_id = auth.uid()
                      and d.status in ('open', 'submitted', 'conflicted')))
  from (select 1) x
  left join edit_locks l on l.school_id = p_school
  left join profiles p on p.user_id = l.user_id
  where is_member(p_school);
$$;

revoke all on function open_draft_for_caller(uuid), acquire_edit_lock(uuid, uuid),
  take_over_lock(uuid), release_lock(uuid), get_lock_status(uuid) from public;
grant execute on function take_over_lock(uuid), release_lock(uuid), get_lock_status(uuid)
  to authenticated;
