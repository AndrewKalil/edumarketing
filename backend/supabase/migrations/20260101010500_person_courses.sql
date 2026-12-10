-- Which courses a teacher teaches. A link, not text, so a renamed, hidden or removed course stays correct.
create table person_courses (
  id         uuid primary key default gen_random_uuid(),
  school_id  uuid not null references schools(id) on delete cascade,
  person_id  uuid not null references people(id) on delete cascade deferrable initially deferred,
  course_id  uuid not null references courses(id) on delete cascade deferrable initially deferred,
  unique (person_id, course_id)
);
create index on person_courses (course_id);

-- Checked at commit so a draft may create the person, the course and the link in any order.
create function assert_person_course_same_school() returns trigger language plpgsql as $$
begin
  if exists (select 1 from person_courses pc where pc.id = new.id
             and (not exists (select 1 from people p where p.id = pc.person_id and p.school_id = pc.school_id)
                  or not exists (select 1 from courses c where c.id = pc.course_id and c.school_id = pc.school_id))) then
    raise exception 'Person course links a row of another school' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger person_courses_same_school after insert or update on person_courses
  deferrable initially deferred for each row execute function assert_person_course_same_school();

select apply_child_policies('person_courses', 'people');

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('person_courses', 'section', 'people', 'id', true, false);
