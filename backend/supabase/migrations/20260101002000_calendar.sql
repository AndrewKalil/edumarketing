-- Ticket 07-calendar. Terms and events, computed "past" state, draft engine hooks.

create table terms (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  school_year_id  uuid not null references school_years(id) on delete cascade,
  name            text not null check (trim(name) <> ''),
  starts_on       date,                          -- blank = dates to be confirmed
  ends_on         date,
  midterm_note    text,                          -- '26–30 Oct'
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id)
);
-- A removed (archived) term frees its name for a new one in the same year.
create unique index terms_year_name on terms (school_year_id, name) where archived_at is null;
create index on terms (school_id, school_year_id);

create table events (
  id                uuid primary key default gen_random_uuid(),
  school_id         uuid not null references schools(id) on delete cascade,
  title             text not null check (trim(title) <> ''),
  starts_at         timestamptz not null,
  ends_at           timestamptz,
  is_all_day        boolean not null default false,
  place             text,
  category          event_category not null default 'school',
  description_md    text,
  image_media_id    uuid references media(id) on delete set null,
  is_hidden         boolean not null default false,
  sort_order        int not null default 0,
  archived_at       timestamptz,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  created_by        uuid references auth.users(id),
  updated_at        timestamptz not null default now(),
  updated_by        uuid references auth.users(id)
);
create index on events (school_id, starts_at);

create trigger events_media_school before insert or update on events
  for each row execute function assert_same_school_media('image_media_id');

create function assert_term_year_school() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from school_years where id = new.school_year_id and school_id = new.school_id) then
    raise exception 'School year belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger terms_year_school before insert or update on terms
  for each row execute function assert_term_year_school();

-- Date order is checked at commit, not per statement. Publish applies a row's field updates one at a time, and
-- moving an event to a later week sets starts_at before ends_at; an immediate CHECK would fail in between.
-- The messages carry the constraint names the admin maps to friendly text.
create function assert_term_dates() returns trigger language plpgsql as $$
begin
  if (new.starts_on is null) <> (new.ends_on is null) or new.ends_on < new.starts_on then
    raise exception 'new row for relation "terms" violates check constraint "term_dates"'
      using errcode = '23514', constraint = 'term_dates';
  end if;
  return null;
end $$;
create constraint trigger term_dates after insert or update on terms
  deferrable initially deferred for each row execute function assert_term_dates();

create function assert_event_dates() returns trigger language plpgsql as $$
begin
  if new.ends_at is not null and new.ends_at < new.starts_at then
    raise exception 'new row for relation "events" violates check constraint "ends_after_start"'
      using errcode = '23514', constraint = 'ends_after_start';
  end if;
  return null;
end $$;
create constraint trigger ends_after_start after insert or update on events
  deferrable initially deferred for each row execute function assert_event_dates();

select apply_content_policies('terms', 'terms');
select apply_content_policies('events', 'events');

-- Computed state, never stored. All-day events last through the end of their last day in the school's timezone.
create function event_is_past(p_ends_at timestamptz, p_starts_at timestamptz, p_all_day boolean, p_tz text)
returns boolean language sql stable as $$
  select case
    when p_all_day then
      (coalesce(p_ends_at, p_starts_at) at time zone p_tz)::date < (now() at time zone p_tz)::date
    else coalesce(p_ends_at, p_starts_at) < now()
  end $$;

-- Draft engine hooks -------------------------------------------------------------------------

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('terms', 'section', 'terms', 'id', false, true),
  ('events', 'section', 'events', 'id', false, true);
