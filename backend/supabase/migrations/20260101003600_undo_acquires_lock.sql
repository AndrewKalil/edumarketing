-- Fix: Undo / Restore on the Review page failed with LOCKED when nobody held the lock.
-- The lock UI is gone (admin ticket 35), so the lock is only taken silently by record_change.
-- After the inactivity TTL it expires, and undo_change / restore_to_change refused to run even
-- though no one else was editing. They now take the lock like record_change does: it raises
-- LOCKED only when ANOTHER user holds an unexpired lock.

create or replace function assert_owner_holds_lock(p_draft uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare d drafts;
begin
  select * into d from drafts where id = p_draft;
  if not found or d.owner_id <> auth.uid() then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  perform acquire_edit_lock(d.school_id, d.id);   -- raises LOCKED when someone else is editing
end $$;
