-- Ticket 33-draft-lock-and-note-rpcs (acquire). Take the editing lock without recording a change.

create function acquire_lock(p_school uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_draft uuid;
begin
  if not can_edit_any(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  select id into v_draft from drafts
   where school_id = p_school and owner_id = auth.uid() and status = 'open';
  if v_draft is null then
    raise exception 'No open draft' using errcode = '22023';
  end if;
  perform acquire_edit_lock(p_school, v_draft);   -- raises LOCKED when someone else is editing
  return v_draft;
end $$;

revoke all on function acquire_lock(uuid) from public;
grant execute on function acquire_lock(uuid) to authenticated;
