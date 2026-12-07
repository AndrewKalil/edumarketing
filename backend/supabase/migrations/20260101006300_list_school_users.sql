-- Ticket 30-list-school-users-rpc. School admins list members and pending invitations
-- with a derived status and last sign-in, and change a member's role and sections.

create type school_user_status as enum ('active', 'invited', 'invite_expired', 'turned_off');

create function list_school_users(p_school uuid)
returns table (
  member_id uuid,
  invitation_id uuid,
  user_id uuid,
  full_name text,
  email text,
  role member_role,
  sections section_key[],
  status school_user_status,
  last_sign_in_at timestamptz,
  invited_at timestamptz,
  invite_expires_at timestamptz,
  invited_by_name text
)
language plpgsql stable security definer set search_path = public, auth as $$
#variable_conflict use_column
begin
  if not can_publish(p_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;

  return query
  select
    m.id,
    i.id,
    m.user_id,
    p.full_name,
    coalesce(p.email, u.email::text),
    m.role,
    coalesce(
      (select array_agg(s.section order by s.section) from member_sections s where s.member_id = m.id),
      '{}'::section_key[]),
    (case
      when not m.is_active then 'turned_off'
      when u.last_sign_in_at is null and i.id is not null then
        case when i.expires_at < now() then 'invite_expired' else 'invited' end
      else 'active'
    end)::school_user_status,
    u.last_sign_in_at,
    i.created_at,
    i.expires_at,
    ip.full_name
  from school_members m
  join auth.users u on u.id = m.user_id
  left join profiles p on p.user_id = m.user_id
  left join invitations i
    on i.school_id = m.school_id and i.accepted_at is null and i.email = lower(u.email::text)
  left join profiles ip on ip.user_id = i.invited_by
  where m.school_id = p_school

  union all

  select
    null::uuid,
    i.id,
    null::uuid,
    null::text,
    i.email,
    i.role,
    i.sections,
    (case when i.expires_at < now() then 'invite_expired' else 'invited' end)::school_user_status,
    null::timestamptz,
    i.created_at,
    i.expires_at,
    ip.full_name
  from invitations i
  left join profiles ip on ip.user_id = i.invited_by
  where i.school_id = p_school
    and i.accepted_at is null
    and not exists (
      select 1 from school_members m2
      join auth.users u2 on u2.id = m2.user_id
      where m2.school_id = p_school and lower(u2.email::text) = i.email);
end $$;

revoke all on function list_school_users(uuid) from public, anon;
grant execute on function list_school_users(uuid) to authenticated;

-- Role and sections change together. The last-admin guard fires on the role update and the
-- deferred role/section constraint validates the combination at commit.
create function update_member(p_member uuid, p_role member_role, p_sections section_key[])
returns void language plpgsql security definer set search_path = public as $$
declare
  v_school uuid;
begin
  select school_id into v_school from school_members where id = p_member;
  if v_school is null or not can_publish(v_school) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;

  update school_members set role = p_role where id = p_member;
  delete from member_sections where member_id = p_member;
  insert into member_sections (member_id, section)
    select p_member, unnest(coalesce(p_sections, '{}'::section_key[]));
end $$;

revoke all on function update_member(uuid, member_role, section_key[]) from public, anon;
grant execute on function update_member(uuid, member_role, section_key[]) to authenticated;
