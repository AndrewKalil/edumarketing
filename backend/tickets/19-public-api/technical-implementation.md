# Ticket 19 — Technical implementation

## Files
- `backend/supabase/migrations/20260101005300_public_api_core.sql`
- `backend/types/database.types.ts` (regenerated)

The schema already exists (`20260101000000_public_api_schema.sql`).

## Lock down anon
```sql
revoke all on all tables in schema public from anon;
alter default privileges in schema public revoke all on tables from anon;

-- Anonymous visitors use get_school_by_hostname() instead of reading the table.
drop policy domains_read on school_domains;
create policy domains_read on school_domains for select to authenticated using (true);
```
Function privileges are left as they are: views call helpers such as `event_is_past` with the caller's rights.

## Views
Every view with an image joins `media` and exposes `image_path`, `image_alt` (`''` when decorative) and `image_position`.

```sql
create view public_api.schools as
select s.id as school_id, s.slug as school_slug, s.name, s.short_name, s.timezone,
       p.motto, p.tagline, p.athletics_name, p.address, p.phone, p.email, p.office_hours,
       p.facebook_url, p.map_embed_url, p.contact_topics, p.admissions_year_label,
       b.brand_primary, b.brand_accent, b.theme_tokens, b.theme_overrides, b.wordmark_line1, b.wordmark_line2,
       crest.path as crest_path, crest.alt_text as crest_alt, share.path as share_image_path,
       y.label as school_year_label, y.starts_on as school_year_starts_on, y.ends_on as school_year_ends_on,
       y.theme_text, y.theme_reference, hero.path as hero_image_path,
       case when hero.is_decorative then '' else hero.alt_text end as hero_image_alt,
       hero.focal_point as hero_image_position
from schools s
left join school_profiles p on p.school_id = s.id
left join school_branding b on b.school_id = s.id
left join media crest on crest.id = b.crest_media_id
left join media share on share.id = b.share_image_media_id
left join school_years y on y.school_id = s.id and y.is_current and y.archived_at is null
left join media hero on hero.id = y.hero_media_id
where s.is_active;

create view public_api.announcements as
select a.id, a.school_id, s.slug as school_slug, a.slug, a.title, a.body_md, a.publish_at, a.expires_at,
       a.is_pinned, a.link_url,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position,
       d.name as attachment_name, f.path as attachment_path, f.size_bytes as attachment_size_bytes
from announcements a
join schools s on s.id = a.school_id and s.is_active
left join media m on m.id = a.image_media_id
left join documents d on d.id = a.document_id and d.archived_at is null
left join media f on f.id = d.file_media_id
where a.archived_at is null and a.publish_at <= now() and (a.expires_at is null or a.expires_at > now());

create view public_api.events as
select e.id, e.school_id, s.slug as school_slug, e.title, e.starts_at, e.ends_at, e.is_all_day, e.place,
       e.category, e.description_md, e.link_label, e.link_url, f.path as document_path,
       t.id as team_id, t.name as team_name,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position,
       event_is_past(e.ends_at, e.starts_at, e.is_all_day, s.timezone) as is_past
from events e
join schools s on s.id = e.school_id and s.is_active
left join media m on m.id = e.image_media_id
left join media f on f.id = e.document_media_id
left join teams t on t.id = e.team_id and t.archived_at is null
where e.archived_at is null and not e.is_hidden;

create view public_api.people as
select p.id, p.school_id, s.slug as school_slug, p.category, p.role, p.display_title, p.honorific, p.full_name,
       p.division, p.gender, y.label as school_year_label, p.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from people p
join schools s on s.id = p.school_id and s.is_active
left join school_years y on y.id = p.school_year_id
left join media m on m.id = p.image_media_id
where p.archived_at is null and p.show_on_site
  and (p.category = 'staff' or (p.consent_recorded_at is not null and y.is_current));
```
Check column names against the migrations before running (later migrations may have added columns to `people`).

## RPCs and grants
```sql
create function public_api.get_school_by_hostname(p_hostname text) returns text
language sql stable security definer set search_path = public as $$
  select s.slug from school_domains d join schools s on s.id = d.school_id and s.is_active
  where d.hostname = lower(p_hostname) $$;

create function public_api.get_upcoming_events(p_school_slug text, p_limit int default 3)
returns setof public_api.events language sql stable security definer set search_path = public as $$
  select e.* from public_api.events e
  where e.school_slug = p_school_slug and not e.is_past
  order by e.starts_at limit greatest(p_limit, 0) $$;

create function public_api.get_site_version(p_school_slug text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce(max(v.version), 0) from site_versions v join schools s on s.id = v.school_id
  where s.slug = p_school_slug $$;

grant select on all tables in schema public_api to anon, authenticated;
grant execute on all functions in schema public_api to anon, authenticated;
alter default privileges in schema public_api grant select on tables to anon, authenticated;
```

## Commands
`supabase migration up --local` (from `backend/`; keeps local content), then `pnpm db:types && pnpm -r typecheck`

## As built
`public_api.schools` also exposes `theme_overrides`, so a site that derives its colours (no stored tokens) honours pinned values. A decorative crest has `crest_alt = ''`. `get_site_version` counts only active schools.
