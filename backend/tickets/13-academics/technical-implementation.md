# Ticket 13 — Technical implementation

## `0013_academics.sql`

```sql
create table course_levels (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  heading text not null check (trim(heading) <> ''),        -- 'Grades 7 to 9 (BJC)'
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table course_subjects (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  name text not null check (trim(name) <> ''),              -- 'Science'
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table course_cells (
  school_id  uuid not null references schools(id) on delete cascade,
  subject_id uuid not null references course_subjects(id) on delete cascade,
  level_id   uuid not null references course_levels(id) on delete cascade,
  text       text not null default '',
  primary key (subject_id, level_id)
);

create table timetable_slots (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  time_text text not null check (trim(time_text) <> ''),    -- '8:00 am'
  activity  text not null check (trim(activity) <> ''),
  sort_order int not null default 0,
  archived_at timestamptz, published_at timestamptz,
  created_at timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create function assert_course_cell_school() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from course_subjects where id = new.subject_id and school_id = new.school_id)
     or not exists (select 1 from course_levels where id = new.level_id and school_id = new.school_id) then
    raise exception 'Cell links a subject or level of another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger course_cells_school before insert or update on course_cells
  for each row execute function assert_course_cell_school();

select apply_content_policies('course_levels', 'academics');
select apply_content_policies('course_subjects', 'academics');
select apply_child_policies('course_cells', 'academics');
select apply_content_policies('timetable_slots', 'academics');
```
Draft-engine note (ticket 17): `course_cells` has a composite primary key. The registry stores `row_id` as the subject id plus `row_key = level_id` (see `draft_changes.row_key` in ticket 17), or equivalently gives cells a surrogate `id`. **Decision: add `id uuid primary key default gen_random_uuid()` and `unique (subject_id, level_id)`**, so every table the engine touches has a single-column uuid key. Apply that change to the SQL above when implementing.

## Tests
- Duplicate `(subject, level)` cell rejected
- Cell mixing school A subject with school B level rejected
- Deleting a level removes its cells; deleting a subject likewise
- Blank subject/level/time/activity rejected
- Member isolation; authenticated writes denied
