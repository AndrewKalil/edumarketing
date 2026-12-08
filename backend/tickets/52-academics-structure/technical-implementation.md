# Technical implementation

All files in `backend/supabase/migrations/`. One concern per file. Audit columns match the existing content tables (`created_at/by`, `updated_at/by`).

## As built (2026-12-08): where the code differs from the sketches below
The migration files are the source of truth. Differences from the SQL sketched below:
- **Audit stamping:** no separate `updated_at` trigger. `apply_content_policies` already adds the `stamp` trigger (`stamp_audit_columns`), as it does for the course grid tables.
- **Commit-time checks:** every cross-row check is a `deferrable initially deferred` constraint trigger that **reads the row again by id**, and does nothing if the row is gone. This covers `assert_division_tree`, `assert_academics_same_school`, `assert_division_archivable` and `assert_people_division_school`. A publish that creates, re-points or deletes rows in any order is checked against the final state. The FKs to `divisions`, `course_categories`, `courses` and `grades` are deferrable too.
- **Media:** `image_media_id` on divisions, grades and courses reuses `assert_same_school_media`.
- **Depth limit:** the limit is `division_max_depth()` (20). Domain 23 mirrors it as `DIVISION_MAX_DEPTH`.
- **Indexes:** extra plain indexes on `divisions(parent_id)`, `grades(division_id)`, `courses(category_id)` and `course_grades(curriculum_document_id)`, for the FK checks.
- **Backfill (007500):**
  - The `activity` triggers on divisions and people, and the `stamp` trigger on people, are disabled while the backfill runs. It is a data move, not an edit.
  - `set constraints all immediate; set constraints all deferred;` flushes the queued checks before the triggers are re-enabled, because Postgres refuses `ALTER TABLE` with pending trigger events.
  - The division leader's title follows `PERSON_TITLE_TABLE` gender wording: "Senior mistress", "Senior master" or "Senior teacher" (the last also when there is no leader).
- **Views (007600):**
  - In the divisions view, the comment no longer swallows `d.description, d.sort_order`.
  - `public_api.course_grades` joins `public_api.courses` and `public_api.grades`. A course grade under a hidden division or an archived category is therefore hidden too.
  - The curriculum's name comes from `documents.name`.


## `20260101007200_divisions_table.sql`
```sql
-- Ticket 52-academics-structure. How a school is led, as a tree.
create table divisions (
  id                uuid primary key default gen_random_uuid(),
  school_id         uuid not null references schools(id) on delete cascade,
  -- Deferrable: a draft may create a new parent and re-point a child in one publish.
  parent_id         uuid references divisions(id) on delete restrict deferrable initially deferred,
  name              text not null check (trim(name) <> ''),
  leader_title      text check (leader_title is null or trim(leader_title) <> ''),
  leader_person_id  uuid references people(id) on delete set null,
  image_media_id    uuid references media(id) on delete set null,  -- overrides the leader's photo on About
  description       text,
  show_on_site      boolean not null default true,
  sort_order        int not null default 0,
  archived_at       timestamptz,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  created_by        uuid references auth.users(id),
  updated_at        timestamptz not null default now(),
  updated_by        uuid references auth.users(id),
  check (parent_id is distinct from id)
);
create index on divisions (school_id, parent_id, sort_order);
create index on divisions (leader_person_id);

create function assert_division_tree() returns trigger language plpgsql as $$
declare
  v_cursor uuid := new.parent_id;
  v_depth  int  := 0;
begin
  if new.parent_id is not null
     and not exists (select 1 from divisions where id = new.parent_id and school_id = new.school_id) then
    raise exception 'Division parent belongs to another school' using errcode = '23514';
  end if;
  if new.leader_person_id is not null
     and not exists (select 1 from people where id = new.leader_person_id and school_id = new.school_id) then
    raise exception 'Division leader belongs to another school' using errcode = '23514';
  end if;
  while v_cursor is not null loop
    if v_cursor = new.id then
      raise exception 'A division cannot sit under itself' using errcode = '23514';
    end if;
    v_depth := v_depth + 1;
    if v_depth > 20 then  -- DIVISION_MAX_DEPTH, mirrored in packages/domain
      raise exception 'Division tree is too deep' using errcode = '23514';
    end if;
    select parent_id into v_cursor from divisions where id = v_cursor;
  end loop;
  return new;
end $$;

create function assert_division_archivable() returns trigger language plpgsql as $$
begin
  if new.archived_at is not null and old.archived_at is null
     and (exists (select 1 from divisions where parent_id = new.id and archived_at is null)
          or exists (select 1 from grades where division_id = new.id and archived_at is null)) then
    raise exception 'Archive or move this division''s subdivisions and grades first' using errcode = '23514';
  end if;
  return new;
end $$;

create constraint trigger divisions_tree
  after insert or update of parent_id, leader_person_id, school_id on divisions
  deferrable initially deferred
  for each row execute function assert_division_tree();
```
Create the `divisions_archivable` constraint trigger (`after update of archived_at`, deferrable initially deferred) in `20260101007300` once `grades` exists, since the function reads it. A constraint trigger runs at commit, so a publish that re-parents several rows is checked on the final tree. `on delete restrict` on `parent_id` blocks deleting a division that still has subdivisions.

Also reuse the existing media same-school check if one exists for `image_media_id` (search `assert_.*media` in migrations); otherwise add the media check to this trigger.

## `20260101007300_grades_courses_tables.sql`
```sql
-- Ticket 52-academics-structure. Grades, course categories, courses and the grades a course is taught in.
create table grades (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  division_id     uuid not null references divisions(id) on delete restrict,
  title           text not null check (trim(title) <> ''),
  description     text,
  image_media_id  uuid references media(id) on delete set null,
  show_on_site    boolean not null default true,
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id)
);
create index on grades (school_id, division_id, sort_order);

create table course_categories (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  name          text not null check (trim(name) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on course_categories (school_id, sort_order);

create table courses (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  category_id     uuid not null references course_categories(id) on delete restrict,
  name            text not null check (trim(name) <> ''),
  slug            text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description     text,
  image_media_id  uuid references media(id) on delete set null,
  show_on_site    boolean not null default true,
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id),
  unique (school_id, slug)
);
create index on courses (school_id, category_id, sort_order);

-- One row per grade a course is taught in. Books and curriculum are per grade.
create table course_grades (
  id                      uuid primary key default gen_random_uuid(),
  school_id               uuid not null references schools(id) on delete cascade,
  course_id               uuid not null references courses(id) on delete cascade,
  grade_id                uuid not null references grades(id) on delete restrict,
  book_list               text,  -- one book per line, shown as typed
  curriculum_document_id  uuid references documents(id) on delete set null,
  unique (course_id, grade_id)
);
create index on course_grades (grade_id);

create function assert_academics_same_school() returns trigger language plpgsql as $$
begin
  if tg_table_name = 'grades' then
    if not exists (select 1 from divisions where id = new.division_id and school_id = new.school_id) then
      raise exception 'Grade division belongs to another school' using errcode = '23514';
    end if;
  elsif tg_table_name = 'courses' then
    if not exists (select 1 from course_categories where id = new.category_id and school_id = new.school_id) then
      raise exception 'Course category belongs to another school' using errcode = '23514';
    end if;
  elsif tg_table_name = 'course_grades' then
    if not exists (select 1 from courses where id = new.course_id and school_id = new.school_id)
       or not exists (select 1 from grades where id = new.grade_id and school_id = new.school_id)
       or (new.curriculum_document_id is not null
           and not exists (select 1 from documents where id = new.curriculum_document_id and school_id = new.school_id)) then
      raise exception 'Course grade links a row of another school' using errcode = '23514';
    end if;
  end if;
  return new;
end $$;

create trigger grades_same_school before insert or update on grades
  for each row execute function assert_academics_same_school();
create trigger courses_same_school before insert or update on courses
  for each row execute function assert_academics_same_school();
create trigger course_grades_same_school before insert or update on course_grades
  for each row execute function assert_academics_same_school();
```
Add the `updated_at` trigger the other content tables use (copy from `20260101004400_academics_tables.sql`).

## `20260101007400_academics_structure_policies.sql`
```sql
-- Ticket 52-academics-structure. Read policies, audit, activity and draft registration.
select apply_content_policies('divisions', 'academics');
select apply_content_policies('grades', 'academics');
select apply_content_policies('course_categories', 'academics');
select apply_content_policies('courses', 'academics');
select apply_child_policies('course_grades', 'academics');

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('divisions',         'section', 'academics', 'id', false, true),
  ('grades',            'section', 'academics', 'id', false, true),
  ('course_categories', 'section', 'academics', 'id', false, true),
  ('courses',           'section', 'academics', 'id', false, true),
  ('course_grades',     'section', 'academics', 'id', true,  false);
```
Check `apply_child_policies` for how it finds the parent (it may need `course_id`); follow what `course_cells` does.

## `20260101007500_people_division_id.sql`
```sql
-- Ticket 52-academics-structure. People point at a division row instead of the fixed enum.
do $$
begin
  if exists (select 1 from draft_changes
             where table_name = 'people' and field = 'division' and state = 'pending') then
    raise exception 'Publish or discard pending changes to people.division before this migration';
  end if;
end $$;

alter table people add column division_id uuid references divisions(id) on delete set null;
create index on people (division_id);

-- Backfill: for each school that uses the enum, create "Whole school" at the root,
-- "High school" and "Elementary" under it, and point people at them.
-- Leaders: the principal leads Whole school, each division's senior master leads it.
```
Write the backfill as one `insert … select` per node with `published_at = now()` and a CTE that maps `(school_id, enum value) → division id`:
| Enum | Division name | Parent | Leader title | Leader |
|---|---|---|---|---|
| `whole_school` | Whole school | none | Principal | first non-archived staff with role `principal` |
| `high_school` | High school | Whole school | Senior master | first staff in `high_school` with role `senior_master` |
| `lower_school` | Elementary | Whole school | Senior master | first staff in `lower_school` with role `senior_master` |

Only create a node a school actually uses (any person with that enum value, or Whole school when the school has a principal). Then `update people set division_id = … where division = …`. Add `assert_people_division_school` (division belongs to the same school) as a `before insert or update of division_id` trigger. Leader and title names are written as the existing `PERSON_DIVISION_LABELS` / role labels so nothing new is invented.

## `20260101007600_public_api_academics_structure.sql`
```sql
-- Ticket 52-academics-structure. What visitors may see of the academics structure.
create view public_api.divisions as
select d.id, d.school_id, s.slug as school_slug, d.parent_id, d.name, d.leader_title,
       p.id as leader_person_id,  -- null when the leader is hidden; the site folds rows by it d.description, d.sort_order,
       p.honorific as leader_honorific, p.full_name as leader_full_name, p.gender as leader_gender,
       coalesce(om.path, pm.path) as image_path,
       case when coalesce(om.is_decorative, pm.is_decorative) then '' else coalesce(om.alt_text, pm.alt_text) end as image_alt,
       coalesce(om.focal_point, pm.focal_point) as image_position
from divisions d
join schools s on s.id = d.school_id and s.is_active
left join people p on p.id = d.leader_person_id and p.archived_at is null and p.show_on_site
left join media pm on pm.id = p.image_media_id
left join media om on om.id = d.image_media_id
where d.archived_at is null and d.show_on_site;
-- A child of a hidden division still appears here; the site drops rows whose parent is missing
-- (domain buildDivisionTree), so hiding a division hides its subtree.

create view public_api.grades as
select g.id, g.school_id, s.slug as school_slug, g.division_id, g.title, g.description, g.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from grades g
join schools s on s.id = g.school_id and s.is_active
join public_api.divisions d on d.id = g.division_id
left join media m on m.id = g.image_media_id
where g.archived_at is null and g.show_on_site;

-- A category with no visible course is still listed here; the site hides empty categories.
create view public_api.course_categories as
select c.id, c.school_id, s.slug as school_slug, c.name, c.sort_order
from course_categories c join schools s on s.id = c.school_id and s.is_active
where c.archived_at is null;

create view public_api.courses as
select c.id, c.school_id, s.slug as school_slug, c.category_id, c.name, c.slug, c.description, c.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from courses c
join schools s on s.id = c.school_id and s.is_active
join course_categories k on k.id = c.category_id and k.archived_at is null
left join media m on m.id = c.image_media_id
where c.archived_at is null and c.show_on_site;

create view public_api.course_grades as
select cg.id, cg.school_id, s.slug as school_slug, cg.course_id, cg.grade_id, cg.book_list,
       doc.name as curriculum_name, f.path as curriculum_path, f.mime_type as curriculum_mime_type
from course_grades cg
join schools s on s.id = cg.school_id and s.is_active
join courses c on c.id = cg.course_id and c.archived_at is null and c.show_on_site
join grades g on g.id = cg.grade_id and g.archived_at is null and g.show_on_site
left join documents doc on doc.id = cg.curriculum_document_id and doc.archived_at is null
left join media f on f.id = doc.file_media_id;

grant select on all tables in schema public_api to anon, authenticated;
```
Then `public_api.people`: `drop view public_api.people; create view public_api.people as …` with the definition from `20260101005300_public_api_core.sql` unchanged plus, appended, `p.division_id, d.name as division_name` (`left join divisions d on d.id = p.division_id and d.archived_at is null`). Re-grant. Check nothing else depends on the view first (`select * from pg_depend …` or search migrations for `public_api.people`).

## Docs and types
- `docs/schema.md`: add the five tables, `people.division_id`, the views, and the rules above.
- `pnpm db:types`.

## Local database
`supabase migration up` (keeps data and drafts; never `db:reset` without asking). Publish or discard pending people drafts first if the guard in 007500 stops it.
