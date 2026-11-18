-- Ticket 18-draft-engine-rpcs (lifecycle). Submit, recall, send back, discard.

create function submit_draft(p_draft uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft for update;
  if not found or d.owner_id <> auth.uid() then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if d.status <> 'open' then
    raise exception 'Draft cannot be submitted in state %', d.status using errcode = '22023';
  end if;
  if not exists (select 1 from draft_changes where draft_id = p_draft and state = 'pending') then
    raise exception 'Draft has no changes' using errcode = '22023';
  end if;
  if exists (select 1 from draft_changes where draft_id = p_draft and state = 'conflicted') then
    raise exception 'Draft has conflicts' using errcode = '22023';
  end if;
  update drafts set status = 'submitted', submitted_at = now(), updated_at = now()
   where id = p_draft;
  delete from edit_locks where school_id = d.school_id and user_id = auth.uid();
end $$;

create function recall_draft(p_draft uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft for update;
  if not found or d.owner_id <> auth.uid() then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if d.status <> 'submitted' then
    raise exception 'Draft cannot be recalled in state %', d.status using errcode = '22023';
  end if;
  update drafts set status = 'open', submitted_at = null, updated_at = now()
   where id = p_draft;
end $$;

create function send_back_draft(p_draft uuid, p_note text default null) returns void
language plpgsql security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft for update;
  if not found or not can_publish(d.school_id) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if d.status <> 'submitted' then
    raise exception 'Draft cannot be sent back in state %', d.status using errcode = '22023';
  end if;
  update drafts set status = 'open', submitted_at = null, review_note = p_note, updated_at = now()
   where id = p_draft;
end $$;

create function discard_draft(p_draft uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft for update;
  if not found or not (d.owner_id = auth.uid() or can_publish(d.school_id)) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if d.status not in ('open', 'submitted', 'conflicted') then
    raise exception 'Draft cannot be discarded in state %', d.status using errcode = '22023';
  end if;
  update draft_changes set state = 'undone'
   where draft_id = p_draft and state in ('pending', 'conflicted');
  update drafts set status = 'discarded', updated_at = now() where id = p_draft;
  delete from edit_locks where draft_id = p_draft;
end $$;

revoke all on function submit_draft(uuid), recall_draft(uuid), send_back_draft(uuid, text),
  discard_draft(uuid) from public;
grant execute on function submit_draft(uuid), recall_draft(uuid), send_back_draft(uuid, text),
  discard_draft(uuid) to authenticated;
