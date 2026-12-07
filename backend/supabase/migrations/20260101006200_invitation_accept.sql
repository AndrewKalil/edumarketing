-- Ticket 23-edge-invite-user. Invitation acceptance and the service-only helpers
-- the invite-user function calls. Browsers can never execute the helpers.

create function mark_invitation_accepted() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.email_confirmed_at is null and new.email_confirmed_at is not null then
    update invitations set accepted_at = now()
     where email = lower(new.email) and accepted_at is null;
  end if;
  return new;
end $$;

create trigger on_auth_user_confirmed after update on auth.users
  for each row execute function mark_invitation_accepted();

create function find_user_by_email(p_email text) returns uuid
language sql stable security definer set search_path = public, auth as $$
  select id from auth.users where lower(email) = lower(p_email)
$$;
revoke all on function find_user_by_email(text) from public, anon, authenticated;

create function add_member(p_school uuid, p_user uuid, p_role member_role, p_sections section_key[])
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid;
begin
  insert into school_members (school_id, user_id, role) values (p_school, p_user, p_role)
  on conflict (school_id, user_id) do update set role = excluded.role, is_active = true
  returning id into v_id;
  delete from member_sections where member_id = v_id;
  insert into member_sections (member_id, section) select v_id, unnest(p_sections);
  return v_id;
end $$;
revoke all on function add_member(uuid, uuid, member_role, section_key[]) from public, anon, authenticated;

-- Deleting a user's sessions cascades to their refresh tokens, so they are signed out everywhere.
create function end_user_sessions(p_user uuid) returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.sessions where user_id = p_user
$$;
revoke all on function end_user_sessions(uuid) from public, anon, authenticated;
