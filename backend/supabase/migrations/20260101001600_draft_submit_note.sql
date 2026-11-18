-- Ticket 33-draft-lock-and-note-rpcs (note). Submit note; resubmitting clears the sent-back note.

alter table drafts add column submit_note text;

drop function submit_draft(uuid);

create function submit_draft(p_draft uuid, p_note text default null) returns void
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
  update drafts
     set status = 'submitted', submitted_at = now(), updated_at = now(),
         submit_note = nullif(btrim(p_note), ''), review_note = null
   where id = p_draft;
  delete from edit_locks where school_id = d.school_id and user_id = auth.uid();
end $$;

create function dismiss_review_note(p_draft uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft for update;
  if not found or d.owner_id <> auth.uid() then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  update drafts set review_note = null, updated_at = now() where id = p_draft;
end $$;

revoke all on function submit_draft(uuid, text), dismiss_review_note(uuid) from public;
grant execute on function submit_draft(uuid, text), dismiss_review_note(uuid) to authenticated;
