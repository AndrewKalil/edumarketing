-- Ticket 38-athletics-tables. Teams and honours shown on the public Athletics page.

create table teams (
  id               uuid primary key default gen_random_uuid(),
  school_id        uuid not null references schools(id) on delete cascade,
  name             text not null check (trim(name) <> ''),
  groups_text      text,
  coach_person_id  uuid references people(id) on delete set null,
  coach_name       text,
  image_media_id   uuid references media(id) on delete set null,
  sort_order       int not null default 0,
  archived_at      timestamptz,
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  created_by       uuid references auth.users(id),
  updated_at       timestamptz not null default now(),
  updated_by       uuid references auth.users(id)
);
create index on teams (school_id, sort_order);

create table honours (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  year_label    text not null check (trim(year_label) <> ''),
  title         text not null check (trim(title) <> ''),
  team_id       uuid references teams(id) on delete set null,
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on honours (school_id, sort_order);

-- A team has a staff coach or a typed name, never both. Checked at commit, not per statement:
-- swapping the coach is two draft changes (set one, clear the other) that publish applies one at a time.
create function assert_team_coach_either() returns trigger language plpgsql as $$
begin
  if exists (select 1 from teams where id = new.id
             and coach_person_id is not null and coach_name is not null) then
    raise exception 'new row for relation "teams" violates check constraint "coach_either"'
      using errcode = '23514', constraint = 'coach_either';
  end if;
  return null;
end $$;
create constraint trigger coach_either after insert or update on teams
  deferrable initially deferred for each row execute function assert_team_coach_either();
