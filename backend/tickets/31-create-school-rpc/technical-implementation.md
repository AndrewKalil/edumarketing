# Ticket 31 — Technical implementation

```sql
create function create_school(p_slug text, p_name text, p_short_name text, p_plan school_plan, p_timezone text,
                              p_hostname text, p_brand_primary text, p_brand_accent text, p_theme_tokens jsonb,
                              p_wordmark_line1 text, p_wordmark_line2 text,
                              p_year_label text, p_year_starts_on date, p_year_ends_on date)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_school uuid := gen_random_uuid();
begin
  if not is_platform_admin() then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  insert into schools (id, slug, name, short_name, plan, timezone) values (v_school, p_slug, p_name, p_short_name, p_plan, p_timezone);
  insert into school_profiles (school_id) values (v_school);
  insert into school_branding (school_id, brand_primary, brand_accent, theme_tokens, wordmark_line1, wordmark_line2)
    values (v_school, p_brand_primary, p_brand_accent, p_theme_tokens, p_wordmark_line1, p_wordmark_line2);
  insert into school_years (school_id, label, starts_on, ends_on, is_current) values (v_school, p_year_label, p_year_starts_on, p_year_ends_on, true);
  if p_hostname is not null then insert into school_domains (hostname, school_id, is_primary) values (lower(p_hostname), v_school, true); end if;
  insert into rebuild_state (school_id) values (v_school);
  return v_school;
exception when unique_violation then
  raise exception 'SLUG_OR_DOMAIN_TAKEN' using errcode = 'P0001';
end $$;

create function set_school_active(p_school uuid, p_active boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_platform_admin() then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  update schools set is_active = p_active, updated_at = now() where id = p_school;
  if not found then raise exception 'SCHOOL_NOT_FOUND' using errcode = 'P0001'; end if;
  perform request_rebuild(p_school);   -- the public site must refresh
end $$;
revoke all on function create_school(...), set_school_active(uuid, boolean), platform_school_overview() from public, anon;
grant execute on function create_school(text,text,text,school_plan,text,text,text,text,jsonb,text,text,text,date,date),
  set_school_active(uuid, boolean) to authenticated;
```
The school has no members until the first admin is invited (admin app calls `invite-user` right after, `role = school_admin`). The last-admin guard (ticket 02) does not block this because no admin exists yet.

## `platform_school_overview` (one query for the Schools list)
```sql
create function platform_school_overview()
returns table (school_id uuid, slug text, name text, plan school_plan, is_active boolean,
               primary_hostname text, bytes_used bigint, member_count int, last_publish_at timestamptz)
language sql stable security definer set search_path = public as $$
  select s.id, s.slug, s.name, s.plan, s.is_active,
         (select d.hostname from school_domains d where d.school_id = s.id and d.is_primary),
         coalesce((select sum(m.size_bytes) from media m where m.school_id = s.id), 0)::bigint,
         (select count(*)::int from school_members sm where sm.school_id = s.id and sm.is_active),
         (select max(v.published_at) from site_versions v where v.school_id = s.id)
  from schools s where is_platform_admin() order by s.name $$;
grant execute on function platform_school_overview() to authenticated;
```
Returns zero rows for anyone who is not a platform admin (the `where is_platform_admin()` guard); tested.

## Tests (paused, see CLAUDE.md; verified by hand in the local DB)
- Only the platform admin can call either function; school admins and editors get FORBIDDEN
- Creates all rows; a second call with the same slug or hostname fails with `SLUG_OR_DOMAIN_TAKEN` and leaves nothing behind (atomic)
- New school appears in `public_api.schools` with its brand tokens; with `set_school_active(false)` it disappears
- The new school's data is invisible to school A's members (tenant isolation)
