# Technical implementation

## `backend/supabase/migrations/20260101010500_person_courses.sql`
```sql
create table person_courses (
  id         uuid primary key default gen_random_uuid(),
  school_id  uuid not null references schools(id) on delete cascade,
  person_id  uuid not null references people(id) on delete cascade deferrable initially deferred,
  course_id  uuid not null references courses(id) on delete cascade deferrable initially deferred,
  unique (person_id, course_id)
);
create index on person_courses (course_id);
```
- `assert_person_courses_same_school()` plus a deferred constraint trigger `person_courses_same_school after insert or update` (read the row again, as `assert_academics_same_school` does).
- `select apply_child_policies('person_courses', 'people');`
- `insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values ('person_courses', 'section', 'people', 'id', true, false);`
- Check that publishing a person's archive does not need to touch links (the view hides them).

## `20260101010600_public_api_person_courses.sql`
```sql
create view public_api.person_courses as
select pc.id, pc.school_id, s.slug as school_slug, pc.person_id, pc.course_id
from person_courses pc
join schools s on s.id = pc.school_id and s.is_active
join people p on p.id = pc.person_id and p.archived_at is null and p.show_on_site
join courses c on c.id = pc.course_id and c.archived_at is null and c.show_on_site
join course_categories k on k.id = c.category_id and k.archived_at is null;
grant select on public_api.person_courses to anon, authenticated;
```

## Seed (gitignored): `backend/seed-assets/people/teachers.sql`
After the people insert, add `insert into person_courses (school_id, person_id, course_id) select ... from (values (person_uuid, 'Course name'), ...) v join courses c on lower(c.name) = lower(v.course_name) and c.school_id = ... on conflict do nothing;`, generated from the existing "Teaches ..." lines. Then set `bio_md = null` for every seeded teacher. List unmatched names under a "Teachers" entry in `SEED-DECISIONS.md`. Seeds run after `academics.sql` so courses exist.

```
supabase migration up
pnpm db:types
pnpm -r typecheck
```
(Reload the seed rows by hand against the local DB; do not run `pnpm db:reset` without asking.)
