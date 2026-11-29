-- Ticket 13-academics. Course grid (subject x level -> text) and the school-day timetable.
-- Every cell is a real row, so cells cannot fall out of step with the columns.

create table course_levels (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  heading       text not null check (trim(heading) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on course_levels (school_id, sort_order);

create table course_subjects (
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
create index on course_subjects (school_id, sort_order);

create table course_cells (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null references schools(id) on delete cascade,
  subject_id  uuid not null references course_subjects(id) on delete cascade,
  level_id    uuid not null references course_levels(id) on delete cascade,
  text        text not null default '',
  unique (subject_id, level_id)
);

create table timetable_slots (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  time_text     text not null check (trim(time_text) <> ''),
  activity      text not null check (trim(activity) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on timetable_slots (school_id, sort_order);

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
