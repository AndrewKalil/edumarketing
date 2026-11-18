# Ticket 33 — Technical implementation

Tests are paused (project `CLAUDE.md`): no pgTAP. The behaviour list at the end is walked by hand with scratchpad SQL.

## `20260101001500_draft_acquire_lock.sql`
```sql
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
```
`acquire_edit_lock` already clears `lock_lost_reason` on the draft, marks the previous holder's draft `expired`, and refreshes `last_activity_at`.

## `20260101001600_draft_submit_note.sql`
```sql
-- Ticket 33-draft-lock-and-note-rpcs (note). Submit note; resubmitting clears the sent-back note.
alter table drafts add column submit_note text;

drop function submit_draft(uuid);
create function submit_draft(p_draft uuid, p_note text default null) returns void
language plpgsql security definer set search_path = public as $$
-- body of the ticket 18 function, plus in the final update:
--   set status = 'submitted', submitted_at = now(), updated_at = now(),
--       submit_note = nullif(btrim(p_note), ''), review_note = null
$$;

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
```
The full `submit_draft` body is copied from `20260101001200_draft_lifecycle.sql` (owner check, `open` check, has pending changes, no conflicted changes, delete the owner's lock).

## Commands
`pnpm db:reset` then `pnpm db:types`; `git diff backend/types/database.types.ts` shows `acquire_lock`, `dismiss_review_note`, `submit_draft` with `p_note` and `drafts.submit_note`.

## Behaviour list (walked by hand, no pgTAP)
- `acquire_lock` as the owner with no lock row → returns the draft id, lock row exists, `lock_lost_reason` null
- `acquire_lock` while another user holds an active lock → `LOCKED` with `details` `{user_id, expires_at}`
- `acquire_lock` after the other holder's lock expired → succeeds, the other draft gets `lock_lost_reason = 'expired'`
- `acquire_lock` with no open draft → `22023`; with no edit right → `42501`
- `submit_draft(id)` and `submit_draft(id, 'note')` both work; blank note stores null; `review_note` is cleared
- `dismiss_review_note` by a non-owner → `42501`
