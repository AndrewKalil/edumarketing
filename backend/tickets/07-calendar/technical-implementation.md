# Ticket 07 — Technical implementation

## `0007_calendar.sql`

```sql
create table terms (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  school_year_id  uuid not null references school_years(id) on delete cascade,
  name            text not null,                 -- 'First term'
  starts_on       date not null,
  ends_on         date not null,
  midterm_note    text,                          -- '26–30 Oct'
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id),
  unique (school_year_id, name),
  constraint term_dates check (ends_on >= starts_on)
);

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
  updated_by        uuid references auth.users(id),
  constraint ends_after_start check (ends_at is null or ends_at >= starts_at)
);
create index on events (school_id, starts_at);
create index on terms (school_id, school_year_id);

select apply_content_policies('terms', 'terms');
select apply_content_policies('events', 'events');

-- Computed state. Used by public_api (ticket 19) and tests.
create function event_is_past(p_ends_at timestamptz, p_starts_at timestamptz,
                              p_all_day boolean, p_tz text) returns boolean
language sql stable as $$
  select case
    when p_all_day then
      (coalesce(p_ends_at, p_starts_at) at time zone p_tz)::date < (now() at time zone p_tz)::date
    else coalesce(p_ends_at, p_starts_at) < now()
  end $$;
```

## Rules not in SQL
- "Expiry after start" for events is the `ends_after_start` constraint above.
- Alt text: `events.image_media_id` points at `media`, whose own constraint guarantees alt text, so no extra check here.
- Image media must belong to the same school as the event. Add a trigger:

```sql
create function assert_same_school_media() returns trigger language plpgsql as $$
declare v_media uuid := (to_jsonb(new) ->> tg_argv[0])::uuid;
begin
  if v_media is not null and not exists
     (select 1 from media where id = v_media and school_id = new.school_id) then
    raise exception 'Media belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger events_media_school before insert or update on events
  for each row execute function assert_same_school_media('image_media_id');
```
Create `assert_same_school_media` once in `0005_media.sql` and attach it to every table with a `*_media_id` in its own migration.

## Tests (`0007_calendar.test.sql`)
- End before start → rejected; end equal to start → accepted
- All-day event dated yesterday (school tz) → `event_is_past` true; dated today → false
- Timed event that ended 1 minute ago → past; ends in 1 minute → not past
- Event pointing at school B's media → rejected
- Duplicate term name in one year rejected; same name in another year accepted
- Authenticated users cannot insert directly (section editors included)
- Daylight saving: event at 2027-03-14 02:30 America/Nassau boundary behaves per `packages/domain` golden values (compare with the TS test table)
