# Ticket 10 — Technical implementation

## `0010_people_athletics.sql`

```sql
create table people (
  id                    uuid primary key default gen_random_uuid(),
  school_id             uuid not null references schools(id) on delete cascade,
  category              person_category not null,
  role                  person_role not null,
  display_title         text,
  honorific             text,                                   -- Ms., Mrs., Mr., Dr.
  full_name             text not null check (trim(full_name) <> ''),
  division              person_division,
  gender                person_gender not null default 'unspecified',
  image_media_id        uuid references media(id) on delete set null,
  profile_url           text check (profile_url is null or profile_url ~ '^https?://'),
  school_year_id        uuid references school_years(id) on delete set null,
  consent_recorded_at   timestamptz,
  consent_recorded_by   uuid references auth.users(id),
  consent_note          text,
  show_on_site          boolean not null default true,
  sort_order            int not null default 0,
  archived_at           timestamptz,
  published_at          timestamptz,
  created_at            timestamptz not null default now(),
  created_by            uuid references auth.users(id),
  updated_at            timestamptz not null default now(),
  updated_by            uuid references auth.users(id),
  constraint student_has_year  check (category <> 'student' or school_year_id is not null),
  constraint student_role      check (category <> 'student' or role in ('head_prefect','deputy_head_prefect','prefect')),
  constraint staff_role        check (category <> 'staff' or role not in ('head_prefect','deputy_head_prefect','prefect')),
  constraint student_consent   check (category <> 'student' or consent_recorded_at is not null or archived_at is not null)
);
create index on people (school_id, category, sort_order);

create function stamp_consent() returns trigger language plpgsql as $$
begin
  if new.consent_recorded_at is not null
     and (tg_op = 'INSERT' or old.consent_recorded_at is distinct from new.consent_recorded_at) then
    new.consent_recorded_by := coalesce(new.consent_recorded_by, current_actor());
  end if;
  return new;
end $$;
create trigger people_consent before insert or update on people
  for each row execute function stamp_consent();
create trigger people_media_school before insert or update on people
  for each row execute function assert_same_school_media('image_media_id');

create table teams (
  id               uuid primary key default gen_random_uuid(),
  school_id        uuid not null references schools(id) on delete cascade,
  name             text not null,                       -- 'Basketball'
  groups_text      text,                                -- 'Senior boys · Junior girls'
  coach_person_id  uuid references people(id) on delete set null,
  coach_name       text,                                -- when the coach is not on the staff list
  image_media_id   uuid references media(id) on delete set null,
  sort_order       int not null default 0,
  archived_at      timestamptz, published_at timestamptz,
  created_at       timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at       timestamptz not null default now(), updated_by uuid references auth.users(id),
  constraint coach_either check (coach_person_id is null or coach_name is null)
);

create table honours (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  year_label    text not null,                          -- '2023'
  title         text not null,
  team_id       uuid references teams(id) on delete set null,
  sort_order    int not null default 0,
  archived_at   timestamptz, published_at timestamptz,
  created_at    timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at    timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create trigger teams_media_school before insert or update on teams
  for each row execute function assert_same_school_media('image_media_id');

-- Coach must be staff of the same school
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

select apply_content_policies('people', 'people');
select apply_content_policies('teams', 'athletics');
select apply_content_policies('honours', 'athletics');
```
`honours.team_id` must also belong to the same school; add the same pattern as `assert_team_coach`.

## Tests
- Student without school year, with a staff role, or with a leadership role missing → rejected
- Staff with `head_prefect` → rejected
- Live student without consent → rejected; with consent, `consent_recorded_by` is stamped with the actor
- Student with `archived_at` set and no consent → accepted (consent revoked path)
- Coach pointing at a student, or at school B's staff → rejected; both `coach_person_id` and `coach_name` → rejected
- Honour linked to another school's team → rejected
- Section editor `coach_a` cannot write `people` directly (live tables have no write policy)
