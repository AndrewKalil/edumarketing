-- Ticket 43-timetable-schedules. Elementary and high school run different bells, so slots belong to a named schedule.

create table timetable_schedules (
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
create index on timetable_schedules (school_id, sort_order);

alter table timetable_slots
  add column schedule_id uuid not null references timetable_schedules(id) on delete cascade;
create index on timetable_slots (schedule_id, sort_order);

create function assert_timetable_slot_school() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from timetable_schedules where id = new.schedule_id and school_id = new.school_id) then
    raise exception 'Slot links a schedule of another school' using errcode = '23514';
  end if;
  return new;
end $$;

create trigger timetable_slots_school before insert or update on timetable_slots
  for each row execute function assert_timetable_slot_school();

select apply_content_policies('timetable_schedules', 'academics');
