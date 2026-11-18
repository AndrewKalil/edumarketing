-- Ticket 03-access-helpers. Permission functions and the tenancy RLS policies.

create function is_platform_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from platform_admins where user_id = auth.uid());
$$;

create function is_member(p_school uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select is_platform_admin() or exists (
    select 1 from school_members
    where school_id = p_school and user_id = auth.uid() and is_active);
$$;

create function has_role(p_school uuid, p_roles member_role[]) returns boolean
language sql stable security definer set search_path = public as $$
  select is_platform_admin() or exists (
    select 1 from school_members
    where school_id = p_school and user_id = auth.uid() and is_active and role = any (p_roles));
$$;

create function can_edit(p_school uuid, p_section section_key) returns boolean
language sql stable security definer set search_path = public as $$
  select is_platform_admin() or exists (
    select 1 from school_members m
    where m.school_id = p_school and m.user_id = auth.uid() and m.is_active
      and (m.role in ('school_admin', 'editor')
           or (m.role = 'section_editor' and exists (
                 select 1 from member_sections s
                 where s.member_id = m.id and s.section = p_section))));
$$;

create function can_publish(p_school uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select has_role(p_school, array['school_admin']::member_role[]);
$$;

revoke all on function is_platform_admin(), is_member(uuid), has_role(uuid, member_role[]),
  can_edit(uuid, section_key), can_publish(uuid) from public;
grant execute on function is_platform_admin(), is_member(uuid), has_role(uuid, member_role[]),
  can_edit(uuid, section_key), can_publish(uuid) to authenticated;

-- schools: members read their school; school admins update it; creation/deletion is platform-only
create policy schools_read   on schools for select to authenticated using (is_member(id));
create policy schools_update on schools for update to authenticated
  using (has_role(id, array['school_admin']::member_role[]))
  with check (has_role(id, array['school_admin']::member_role[]));
create policy schools_platform_write on schools for all to authenticated
  using (is_platform_admin()) with check (is_platform_admin());

-- domains: public read (the web app resolves hostname -> school); platform admin writes
create policy domains_read  on school_domains for select to anon, authenticated using (true);
create policy domains_write on school_domains for all to authenticated
  using (is_platform_admin()) with check (is_platform_admin());

-- profiles: you see people who share a school with you, and yourself; you edit only yourself
create policy profiles_read on profiles for select to authenticated using (
  user_id = auth.uid() or is_platform_admin() or exists (
    select 1 from school_members a join school_members b on a.school_id = b.school_id
    where a.user_id = auth.uid() and a.is_active and b.user_id = profiles.user_id));
create policy profiles_update_self on profiles for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- platform_admins: readable only by platform admins; NO write policy at all
create policy platform_admins_read on platform_admins for select to authenticated using (is_platform_admin());

-- members
create policy members_read  on school_members for select to authenticated
  using (is_member(school_id) or user_id = auth.uid());
create policy members_write on school_members for all to authenticated
  using (has_role(school_id, array['school_admin']::member_role[]))
  with check (has_role(school_id, array['school_admin']::member_role[]));
create policy member_sections_read  on member_sections for select to authenticated using (
  exists (select 1 from school_members m where m.id = member_id and (is_member(m.school_id) or m.user_id = auth.uid())));
-- with check repeats the using clause so inserts cannot target another school's member
create policy member_sections_write on member_sections for all to authenticated
  using (exists (select 1 from school_members m where m.id = member_id
                 and has_role(m.school_id, array['school_admin']::member_role[])))
  with check (exists (select 1 from school_members m where m.id = member_id
                      and has_role(m.school_id, array['school_admin']::member_role[])));

-- invitations: school admins only (the edge function uses the service key)
create policy invitations_admin on invitations for all to authenticated
  using (has_role(school_id, array['school_admin']::member_role[]))
  with check (has_role(school_id, array['school_admin']::member_role[]));
