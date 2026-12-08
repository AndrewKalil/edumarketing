-- Ticket 52-academics-structure. Grades, course categories, courses and the grades a course is taught in.

create table grades (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  division_id     uuid not null references divisions(id) on delete restrict deferrable initially deferred,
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
create index on grades (division_id);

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
  category_id     uuid not null references course_categories(id) on delete restrict deferrable initially deferred,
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
create index on courses (category_id);

-- One row per grade a course is taught in. Books and curriculum are per grade.
create table course_grades (
  id                      uuid primary key default gen_random_uuid(),
  school_id               uuid not null references schools(id) on delete cascade,
  course_id               uuid not null references courses(id) on delete cascade deferrable initially deferred,
  grade_id                uuid not null references grades(id) on delete restrict deferrable initially deferred,
  book_list               text,  -- one book per line, shown as typed
  curriculum_document_id  uuid references documents(id) on delete set null,
  unique (course_id, grade_id)
);
create index on course_grades (grade_id);
create index on course_grades (curriculum_document_id);

-- Checked at commit: a draft may create the course, its category and its grade rows in any order.
-- The row is read again so later changes in the same publish are judged on the final state.
create function assert_academics_same_school() returns trigger language plpgsql as $$
begin
  if tg_table_name = 'grades' then
    if exists (select 1 from grades g where g.id = new.id
               and not exists (select 1 from divisions d where d.id = g.division_id and d.school_id = g.school_id)) then
      raise exception 'Grade division belongs to another school' using errcode = '23514';
    end if;
  elsif tg_table_name = 'courses' then
    if exists (select 1 from courses c where c.id = new.id
               and not exists (select 1 from course_categories k where k.id = c.category_id and k.school_id = c.school_id)) then
      raise exception 'Course category belongs to another school' using errcode = '23514';
    end if;
  elsif tg_table_name = 'course_grades' then
    if exists (select 1 from course_grades cg where cg.id = new.id
               and (not exists (select 1 from courses c where c.id = cg.course_id and c.school_id = cg.school_id)
                    or not exists (select 1 from grades g where g.id = cg.grade_id and g.school_id = cg.school_id)
                    or (cg.curriculum_document_id is not null
                        and not exists (select 1 from documents d
                                        where d.id = cg.curriculum_document_id and d.school_id = cg.school_id)))) then
      raise exception 'Course grade links a row of another school' using errcode = '23514';
    end if;
  end if;
  return null;
end $$;

create constraint trigger grades_same_school after insert or update on grades
  deferrable initially deferred for each row execute function assert_academics_same_school();
create constraint trigger courses_same_school after insert or update on courses
  deferrable initially deferred for each row execute function assert_academics_same_school();
create constraint trigger course_grades_same_school after insert or update on course_grades
  deferrable initially deferred for each row execute function assert_academics_same_school();

create trigger grades_media_school before insert or update on grades
  for each row execute function assert_same_school_media('image_media_id');
create trigger courses_media_school before insert or update on courses
  for each row execute function assert_same_school_media('image_media_id');

-- A division cannot be archived while it still has live subdivisions or grades.
create function assert_division_archivable() returns trigger language plpgsql as $$
begin
  if exists (select 1 from divisions d where d.id = new.id and d.archived_at is not null)
     and (exists (select 1 from divisions where parent_id = new.id and archived_at is null)
          or exists (select 1 from grades where division_id = new.id and archived_at is null)) then
    raise exception 'Archive or move this division''s subdivisions and grades first' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger divisions_archivable
  after update of archived_at on divisions
  deferrable initially deferred
  for each row when (new.archived_at is not null and old.archived_at is null)
  execute function assert_division_archivable();
