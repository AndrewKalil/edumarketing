# Ticket 30 — Technical implementation

```sql
create type school_user_status as enum ('active', 'invited', 'invite_expired', 'turned_off');

create function list_school_users(p_school uuid)
returns table (member_id uuid, invitation_id uuid, user_id uuid, full_name text, email text,
               role member_role, sections section_key[], status school_user_status,
               last_sign_in_at timestamptz, invited_at timestamptz, invite_expires_at timestamptz)
language plpgsql stable security definer set search_path = public, auth as $$
begin
  if not can_publish(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  return query
  select m.id, null::uuid, m.user_id, p.full_name, p.email, m.role,
         coalesce((select array_agg(s.section order by s.section) from member_sections s where s.member_id = m.id), '{}'),
         case when m.is_active then 'active' else 'turned_off' end::school_user_status,
         u.last_sign_in_at, null::timestamptz, null::timestamptz
  from school_members m
  join profiles p on p.user_id = m.user_id
  join auth.users u on u.id = m.user_id
  where m.school_id = p_school
  union all
  select null::uuid, i.id, null::uuid, null, i.email, i.role, i.sections,
         case when i.expires_at < now() then 'invite_expired' else 'invited' end::school_user_status,
         null::timestamptz, i.created_at, i.expires_at
  from invitations i
  where i.school_id = p_school and i.accepted_at is null
    and not exists (select 1 from profiles p2 join school_members m2 on m2.user_id = p2.user_id
                    where m2.school_id = p_school and lower(p2.email) = i.email);
end $$;
grant execute on function list_school_users(uuid) to authenticated;
```
(An invited user who already has a membership row — created by `add_member` at invite time — appears once, as the member; the `not exists` hides the matching pending invitation. Adjust the status for such a member to `invited` when `last_sign_in_at is null` and a pending invitation exists; cover this in the tests.)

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
