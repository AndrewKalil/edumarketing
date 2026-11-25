-- Ticket 10-people-athletics (people part). Staff and student leaders shown on the website.
-- Roles are stored neutral (head_prefect); the gender-worded label is derived in packages/domain.
-- Teams and honours ship with the athletics ticket.

create table people (
  id                    uuid primary key default gen_random_uuid(),
  school_id             uuid not null references schools(id) on delete cascade,
  category              person_category not null,
  role                  person_role not null,
  display_title         text,
  honorific             text,
  full_name             text not null check (trim(full_name) <> ''),
  division              person_division,
  gender                person_gender not null default 'unspecified',
  image_media_id        uuid references media(id) on delete set null,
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
  constraint student_has_year check (category <> 'student' or school_year_id is not null),
  constraint student_role     check (category <> 'student' or role in ('head_prefect', 'deputy_head_prefect', 'prefect')),
  constraint staff_role       check (category <> 'staff' or role not in ('head_prefect', 'deputy_head_prefect', 'prefect'))
);
create index on people (school_id, category, sort_order);

-- A live student always has consent unless archived. Checked at commit, not per statement: removing consent is
-- two draft changes (clear consent, archive) that publish applies one at a time, so an immediate CHECK would
-- fail between them. Publishing only the clear still fails at commit. The trigger re-reads the row by id and
-- keeps the constraint name the admin maps to text.
create function assert_student_consent() returns trigger language plpgsql as $$
begin
  if exists (select 1 from people where id = new.id and category = 'student'
             and consent_recorded_at is null and archived_at is null) then
    raise exception 'new row for relation "people" violates check constraint "student_consent"'
      using errcode = '23514', constraint = 'student_consent';
  end if;
  return null;
end $$;
create constraint trigger student_consent after insert or update on people
  deferrable initially deferred for each row execute function assert_student_consent();
