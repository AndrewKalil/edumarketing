-- Date order for announcements and school years is checked at commit, like events and terms (20260101002000).
-- Publish applies a row's field updates one at a time, so moving a live row's dates in two steps (new start, then
-- new end) fails an immediate CHECK in between. The messages keep the constraint names the admin maps to text.

alter table announcements drop constraint announcement_expiry;
alter table school_years drop constraint year_dates;

-- A deferred trigger fires once per queued row version, so each function re-reads the row's final state by id
-- instead of trusting `new`, which may be an intermediate version from earlier in the same publish.
create function assert_announcement_expiry() returns trigger language plpgsql as $$
begin
  if exists (select 1 from announcements where id = new.id and expires_at is not null and expires_at <= publish_at) then
    raise exception 'new row for relation "announcements" violates check constraint "announcement_expiry"'
      using errcode = '23514', constraint = 'announcement_expiry';
  end if;
  return null;
end $$;
create constraint trigger announcement_expiry after insert or update on announcements
  deferrable initially deferred for each row execute function assert_announcement_expiry();

create function assert_year_dates() returns trigger language plpgsql as $$
begin
  if exists (select 1 from school_years where id = new.id and ends_on <= starts_on) then
    raise exception 'new row for relation "school_years" violates check constraint "year_dates"'
      using errcode = '23514', constraint = 'year_dates';
  end if;
  return null;
end $$;
create constraint trigger year_dates after insert or update on school_years
  deferrable initially deferred for each row execute function assert_year_dates();

-- The no-overlap rule builds daterange(start, end), which raises immediately when start is past end (mid-publish).
-- Order the bounds inside the expression and defer the check; year_dates above still rejects the bad order at commit.
alter table school_years drop constraint years_no_overlap;
alter table school_years add constraint years_no_overlap exclude using gist (
  school_id with =,
  daterange(least(starts_on, ends_on), greatest(starts_on, ends_on), '[]') with &&)
  where (archived_at is null) deferrable initially deferred;

-- Same fix for the triggers created in 20260101002000_calendar.sql.
create or replace function assert_term_dates() returns trigger language plpgsql as $$
begin
  if exists (select 1 from terms where id = new.id
             and ((starts_on is null) <> (ends_on is null) or ends_on < starts_on)) then
    raise exception 'new row for relation "terms" violates check constraint "term_dates"'
      using errcode = '23514', constraint = 'term_dates';
  end if;
  return null;
end $$;

create or replace function assert_event_dates() returns trigger language plpgsql as $$
begin
  if exists (select 1 from events where id = new.id and ends_at is not null and ends_at < starts_at) then
    raise exception 'new row for relation "events" violates check constraint "ends_after_start"'
      using errcode = '23514', constraint = 'ends_after_start';
  end if;
  return null;
end $$;
