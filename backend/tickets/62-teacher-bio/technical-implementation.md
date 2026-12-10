# Technical implementation

## `backend/supabase/migrations/20260101010300_people_bio_column.sql`
```sql
do $$
begin
  if exists (select 1 from draft_changes where state = 'pending' and table_name = 'people' and field = 'bio_md') then
    raise exception 'Publish or discard pending changes to people.bio_md before this migration';
  end if;
end $$;

alter table people add column bio_md text;
```

## `20260101010400_public_api_people_bio.sql`
Same body as `20260101007800` plus `p.bio_md` at the end (confirm against the live definition with `\d+ public_api.people` first):
```sql
drop view public_api.people;
create view public_api.people as
select p.id, p.school_id, s.slug as school_slug, p.category, p.role, p.display_title, p.honorific, p.full_name,
       p.gender, y.label as school_year_label, p.sort_order,
       m.path as image_path,
       case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position,
       p.division_id, dv.name as division_name,
       p.bio_md
from people p
join schools s on s.id = p.school_id and s.is_active
left join school_years y on y.id = p.school_year_id
left join media m on m.id = p.image_media_id
left join divisions dv on dv.id = p.division_id and dv.archived_at is null
where p.archived_at is null
  and p.show_on_site
  and (p.category = 'staff' or (p.consent_recorded_at is not null and y.is_current));

grant select on public_api.people to anon, authenticated;
```

## Seed (gitignored): `backend/seed-assets/people/teachers.sql`
One-off, run by hand, not a feature:
1. Read FACTS with the teacher-assistant client (`teacher-assistant/backend/src/integrations/facts/`, creds in its `.env`). Classes `yearId==29`, sliced `classId>=N,classId<N+100`, checking `results.length == rowCount` per slice. Staff and People 25 ids per query.
2. Keep the classes the academics seed kept (same drops as `SEED-DECISIONS.md`). Store the teacher only, never student names.
3. For each distinct teacher with a kept class: a `people` row (`category staff`, `role teacher`, honorific and full name from FACTS, `show_on_site false`, `sort_order` by name). If `people.sql` already has that person (match by name), update that row instead and keep its photo and role.
4. `bio_md` = one line from the kept course names, e.g. `Teaches Art, Bible and Physical Education.` Course names come from FACTS (as already cleaned in the academics seed), so nothing is invented. No years or personal details.
5. Deterministic uuids like the other seeds. Load from the reset script the way `academics.sql` is.
6. Add a "Teachers" entry to `SEED-DECISIONS.md` (source, hidden by default, subjects line only, bios to be written by the school).

```
pnpm db:reset
pnpm db:types
```
