# Ticket 47 — Technical implementation

## Files
- `backend/supabase/migrations/20260101005500_public_api_pages.sql`
- `backend/types/database.types.ts` (regenerated)

## Simple list views
Each view is written out explicitly with this shape:
```sql
create view public_api.about_reasons as
select x.id, x.school_id, s.slug as school_slug, x.title, x.body_md, x.sort_order
from about_reasons x join schools s on s.id = x.school_id and s.is_active
where x.archived_at is null;
```
| View | Its own columns |
|---|---|
| `about_reasons` | `title, body_md` |
| `history_items` | `year_label, body_md` |
| `principles` | `title, body_md` |
| `course_levels` | `heading` |
| `course_subjects` | `name` |
| `timetable_schedules` | `heading` |
| `admission_steps` | `title, body_md` |
| `admission_dates` | `label, date_text` |
| `fees` | `level, amount_text, note` |
| `required_documents` | `label, note` |

## Views with parents
```sql
create view public_api.course_cells as
select c.id, c.school_id, s.slug as school_slug, c.subject_id, c.level_id, c.text
from course_cells c
join course_subjects cs on cs.id = c.subject_id and cs.archived_at is null
join course_levels cl on cl.id = c.level_id and cl.archived_at is null
join schools s on s.id = c.school_id and s.is_active;

create view public_api.timetable_slots as
select t.id, t.school_id, s.slug as school_slug, t.schedule_id, t.time_text, t.activity, t.sort_order
from timetable_slots t
join timetable_schedules sc on sc.id = t.schedule_id and sc.archived_at is null
join schools s on s.id = t.school_id and s.is_active
where t.archived_at is null;

create view public_api.teams as
select t.id, t.school_id, s.slug as school_slug, t.name, t.groups_text, t.coach_name, t.sort_order,
       p.honorific as coach_person_honorific, p.full_name as coach_person_full_name, p.gender as coach_person_gender,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from teams t
join schools s on s.id = t.school_id and s.is_active
left join people p on p.id = t.coach_person_id and p.category = 'staff' and p.archived_at is null and p.show_on_site
left join media m on m.id = t.image_media_id
where t.archived_at is null;

create view public_api.honours as
select h.id, h.school_id, s.slug as school_slug, h.year_label, h.title, t.id as team_id, t.name as team_name,
       h.sort_order
from honours h
join schools s on s.id = h.school_id and s.is_active
left join teams t on t.id = h.team_id and t.archived_at is null
where h.archived_at is null;

grant select on all tables in schema public_api to anon, authenticated;
```

## Commands
`pnpm db:reset && pnpm db:types && pnpm -r typecheck`

## As built
Applied to the local database with `supabase migration up --local` (no reset, local content kept), then `pnpm db:types`. The SQL ran unchanged.
