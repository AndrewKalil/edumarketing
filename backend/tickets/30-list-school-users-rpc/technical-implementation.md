# Ticket 30 — Technical implementation

Migration file: `backend/supabase/migrations/20260101006300_list_school_users.sql` (migrations are timestamp-named, not `0026_`). No pgTAP file while tests are paused (CLAUDE.md).

`invite-user` (ticket 23) creates the `school_members` row **and** the pending `invitations` row together, so an invited person is a member with `last_sign_in_at is null` and a pending invitation. The RPC joins the pending invitation onto the member; invitations with no matching member (none today, kept for safety) are listed as invitation-only rows. Status rules: inactive member = `turned_off`; never signed in with a pending invitation = `invited` / `invite_expired` by `expires_at`; otherwise `active`. `#variable_conflict use_column` avoids clashes between the `returns table` names and column names. Emails come from `auth.users` (profile may be missing).

```sql
create type school_user_status as enum ('active', 'invited', 'invite_expired', 'turned_off');

create function list_school_users(p_school uuid)
returns table (member_id uuid, invitation_id uuid, user_id uuid, full_name text, email text,
               role member_role, sections section_key[], status school_user_status,
               last_sign_in_at timestamptz, invited_at timestamptz, invite_expires_at timestamptz,
               invited_by_name text)
language plpgsql stable security definer set search_path = public, auth as $$
#variable_conflict use_column
begin
  if not can_publish(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  return query
  -- member rows (left-join their pending invitation), then invitation-only rows
  ...
end $$;
grant execute on function list_school_users(uuid) to authenticated;
```
(See the migration for the full body.)

## `update_member` (role + sections atomically, used by the Users screen)
```sql
create function update_member(p_member uuid, p_role member_role, p_sections section_key[])
returns void language plpgsql security definer set search_path = public as $$
declare v_school uuid;
begin
  select school_id into v_school from school_members where id = p_member;
  if v_school is null or not has_role(v_school, array['school_admin']::member_role[]) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  update school_members set role = p_role where id = p_member;       -- last-admin guard (ticket 02) fires here
  delete from member_sections where member_id = p_member;
  insert into member_sections (member_id, section) select p_member, unnest(p_sections);
end $$;
grant execute on function update_member(uuid, member_role, section_key[]) to authenticated;
```
The deferred role/section constraint (ticket 02) validates the combination at commit. Tests: admin A can change a member of A, not of B; demoting the only admin fails with "Every school needs at least one admin"; `editor` role with sections fails; `section_editor` with none fails; editors cannot call it.

## Tests
- `admin_a` gets all members of A; `editor_a` and `lunch_a` get FORBIDDEN; `admin_b` FORBIDDEN for A
- Statuses: active, turned off, invited (future expiry), invite expired (past expiry)
- Member who has not signed in yet and has a pending invitation shows `invited`
- Sections array correct for section editors, empty for others
- `last_sign_in_at` returned; no other `auth.users` column leaks (assert the returned column list)
