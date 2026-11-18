# Ticket 19 — Technical implementation

## `0019_public_api.sql`

```sql
create schema if not exists public_api; -- first created by backend ticket 00
grant usage on schema public_api to anon, authenticated;

-- Anonymous users get nothing on public tables
revoke all on all tables in schema public from anon;
revoke all on all functions in schema public from anon;
drop policy domains_read on school_domains;          -- replaced by get_school_by_hostname()
drop policy psd_read on page_section_definitions;    -- definitions are exposed through the page_sections view
```

## Resolved media helper
```sql
create function public_api.media_url_columns() ... -- not a function: every view below joins media like this:
--   left join media m on m.id = e.image_media_id
--   m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt, m.focal_point as image_position
```
Decorative images return `image_alt = ''` (explicitly empty so `<img alt="">` is rendered), a real description otherwise.

## Views (pattern; write each explicitly)
```sql
create view public_api.schools as
select s.id as school_id, s.slug, s.name, s.short_name, s.timezone,
       p.motto, p.tagline, p.athletics_name, p.address, p.phone, p.email, p.office_hours,
       p.facebook_url, p.map_embed_url, p.contact_topics,
       b.brand_primary, b.brand_accent, b.theme_tokens, b.wordmark_line1, b.wordmark_line2,
       crest.path as crest_path, crest.alt_text as crest_alt,
       share.path as share_image_path,
       y.label as school_year_label, y.theme_text, y.theme_reference,
       hero.path as hero_image_path, hero.alt_text as hero_image_alt, hero.focal_point as hero_image_position
from schools s
left join school_profiles p on p.school_id = s.id
left join school_branding b on b.school_id = s.id
left join media crest on crest.id = b.crest_media_id
left join media share on share.id = b.share_image_media_id
left join school_years y on y.school_id = s.id and y.is_current
left join media hero on hero.id = y.hero_media_id
where s.is_active;

create view public_api.events as
select e.id, e.school_id, s.slug as school_slug, e.title, e.starts_at, e.ends_at, e.is_all_day, e.place,
       e.category, e.description_md, m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt, m.focal_point as image_position,
       event_is_past(e.ends_at, e.starts_at, e.is_all_day, s.timezone) as is_past
from events e join schools s on s.id = e.school_id and s.is_active
left join media m on m.id = e.image_media_id
where e.archived_at is null and not e.is_hidden;

create view public_api.announcements as
select a.id, a.school_id, s.slug as school_slug, a.slug, a.title, a.body_md, a.publish_at, a.expires_at,
       a.is_pinned, a.link_url, a.document_id, m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt, m.focal_point as image_position
from announcements a join schools s on s.id = a.school_id and s.is_active
left join media m on m.id = a.image_media_id
where a.archived_at is null and a.publish_at <= now() and (a.expires_at is null or a.expires_at > now());

create view public_api.people as
select p.id, p.school_id, s.slug as school_slug, p.category, p.role, p.display_title, p.honorific, p.full_name,
       p.division, p.gender, p.profile_url, y.label as school_year_label, p.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from people p join schools s on s.id = p.school_id and s.is_active
left join school_years y on y.id = p.school_year_id
left join media m on m.id = p.image_media_id
where p.archived_at is null and p.show_on_site
  and (p.category = 'staff'
       or (p.consent_recorded_at is not null and y.is_current));
```
Write the remaining views the same way, one per public set, each with `archived_at is null` (parents) and a join to the parent for children: `terms`, `documents` (with `file_path`, `size_bytes`, `mime_type` from media), `lunch_weeks`/`lunch_days`/`lunch_items` (children visible only when the week is live and not archived), `teams`, `honours`, `uniform_groups`, `uniform_options`, `admission_steps`, `admission_dates`, `fees`, `required_documents`, `course_levels`, `course_subjects`, `course_cells`, `timetable_slots`, `about_reasons`, `history_items`, `principles`, `page_sections` (joined to its definition for `label`, plus resolved image), `page_section_items`.

Documents of type `announcement_attachment` are visible only through their announcement, not in the public document lists: add `where type <> 'announcement_attachment'` to `public_api.documents` and expose attachment details inside `public_api.announcements` via a lateral join (`attachment_name`, `attachment_path`).

Ordering is not a view concern; the web app orders with `packages/domain` helpers (design system §3.6).

## RPCs
```sql
create function public_api.get_school_by_hostname(p_hostname text) returns text    -- returns slug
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

create function public_api.get_current_lunch_week(p_school_slug text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_school schools; v_today date; v_dow int; v_monday date; v_week lunch_weeks; v_label text;
begin
  select * into v_school from schools where slug = p_school_slug and is_active;
  if not found then return null; end if;
  v_today  := (now() at time zone v_school.timezone)::date;
  v_dow    := extract(isodow from v_today)::int;
  v_monday := v_today - (v_dow - 1);
  if v_dow >= 6 then
    select * into v_week from lunch_weeks where school_id = v_school.id and archived_at is null and week_start = v_monday + 7;
    v_label := 'next';
    if not found then
      select * into v_week from lunch_weeks where school_id = v_school.id and archived_at is null and week_start = v_monday;
      v_label := 'last';
    end if;
  else
    select * into v_week from lunch_weeks where school_id = v_school.id and archived_at is null and week_start = v_monday;
    v_label := 'current';
  end if;
  if v_week.id is null then return null; end if;
  return jsonb_build_object('label', v_label, 'week', to_jsonb(v_week) - 'created_by' - 'updated_by',
    'days', (select coalesce(jsonb_agg(to_jsonb(d) - 'school_id' || jsonb_build_object('items',
              (select coalesce(jsonb_agg(to_jsonb(i) - 'school_id' order by i.sort_order), '[]')
               from lunch_items i where i.day_id = d.id)) order by d.weekday), '[]')
             from lunch_days d where d.week_id = v_week.id));
end $$;
```
Resolving item images inside the JSON: join `media` in the inner subselect (`item_image_path`, `item_image_alt`) so the shape matches the other views.

## Grants
```sql
grant select on all tables in schema public_api to anon, authenticated;
grant execute on all functions in schema public_api to anon, authenticated;
alter default privileges in schema public_api grant select on tables to anon, authenticated;
```
In `supabase/config.toml` `public_api` is already in `[api].schemas` (ticket 00).

## Tests (`0019_public_api.test.sql`, run as `anon`)
- Anon `select * from events` (public schema) → permission denied; `public_api.events` works
- Archived and hidden events absent; past event has `is_past = true`; upcoming RPC returns only future ones, ordered, limited
- Announcement with `publish_at` in the future or `expires_at` in the past is absent; a pinned one is returned with `is_pinned`
- Student with consent in the current year appears; student from a past year, archived, or `show_on_site = false` does not; staff appear regardless of year
- Inactive school (`is_active = false`) disappears from every view and from `get_school_by_hostname`
- Decorative image returns `image_alt = ''`; normal image returns its alt
- Lunch RPC: Wednesday with a published current week → `current`; Saturday with next week published → `next`; Saturday with only this week → `last`; Saturday with nothing → null; all computed in the **school's** timezone (test a school in `Pacific/Auckland` on a UTC date that is already the next day there)
- `announcement_attachment` documents absent from `public_api.documents`, present via the announcement
- No view exposes `created_by` / `updated_by` columns (assert by querying `information_schema.columns` for `public_api`)
