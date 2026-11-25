# Backend ticket 38 — Technical implementation

One concern per migration file, never edited after merge.

## `20260101003700_athletics_tables.sql`

```sql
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
```

## `20260101003800_athletics_policies.sql`

```sql
-- Ticket 38-athletics-tables. Policies, audit and same-school guards.

select apply_content_policies('teams', 'athletics');
select apply_content_policies('honours', 'athletics');

create trigger teams_media_school before insert or update on teams
  for each row execute function assert_same_school_media('image_media_id');

-- The coach must be a staff member of the same school.
create function assert_team_coach() returns trigger language plpgsql as $$
begin
  if new.coach_person_id is not null and not exists (
     select 1 from people where id = new.coach_person_id
       and school_id = new.school_id and category = 'staff') then
    raise exception 'Coach must be a staff member of this school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger teams_coach before insert or update on teams
  for each row execute function assert_team_coach();

-- An honour's team must belong to the same school.
create function assert_honour_team() returns trigger language plpgsql as $$
begin
  if new.team_id is not null and not exists (
     select 1 from teams where id = new.team_id and school_id = new.school_id) then
    raise exception 'Team belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger honours_team before insert or update on honours
  for each row execute function assert_honour_team();
```

## Seed

Append dev rows to `backend/supabase/seed.dev.sql` from `sunland-website-project/content/sunland-seed.json:1065-1175`: Basketball, Volleyball, Track and field, Softball, Soccer, Sports day (no coach) and the five honours. Keep the `[Year]` honour as is (text in square brackets is a school-confirm placeholder). Do not invent coaches; leave `coach_name` null unless the seed has one.

## Rules

- Constraint names stay `coach_either` so the admin can map them to text.
- No tests for now (project override).

## Commands

```bash
pnpm db:reset
```
