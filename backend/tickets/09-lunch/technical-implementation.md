# Ticket 09 — Technical implementation

Migration names below use the prefix order; confirm the next free timestamp with `ls backend/supabase/migrations` before creating them (latest at time of writing: `20260101002100_*`).

## 1. `20260101002200_lunch_tables.sql`

```sql
create table lunch_weeks (
  id                   uuid primary key default gen_random_uuid(),
  school_id            uuid not null references schools(id) on delete cascade,
  week_start           date not null,
  title                text,
  notes_md             text,
  copied_from_week_id  uuid references lunch_weeks(id) on delete set null,
  sort_order           int not null default 0,
  archived_at          timestamptz,
  published_at         timestamptz,
  created_at           timestamptz not null default now(),
  created_by           uuid references auth.users(id),
  updated_at           timestamptz not null default now(),
  updated_by           uuid references auth.users(id),
  unique (school_id, week_start),
  constraint week_starts_monday check (extract(isodow from week_start) = 1)
);

create table lunch_days (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  week_id       uuid not null references lunch_weeks(id) on delete cascade,
  weekday       smallint not null check (weekday between 1 and 5),
  is_no_lunch   boolean not null default false,
  note          text,
  unique (week_id, weekday)
);

create table lunch_items (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  day_id          uuid not null references lunch_days(id) on delete cascade,
  name            text not null check (trim(name) <> ''),
  description     text,
  kind            lunch_item_kind not null default 'main',
  is_special      boolean not null default false,
  price           numeric(8,2) check (price is null or price >= 0),
  dietary_tags    text[] not null default '{}',
  image_media_id  uuid references media(id) on delete set null,
  sort_order      int not null default 0
);
create index on lunch_days (week_id);
create index on lunch_items (day_id);
```

## 2. `20260101002300_lunch_policies.sql`

```sql
select apply_content_policies('lunch_weeks', 'lunch');
select apply_child_policies('lunch_days', 'lunch');
select apply_child_policies('lunch_items', 'lunch');

-- Children must share the parent's school
create function assert_lunch_child_school() returns trigger language plpgsql as $$
begin
  if tg_table_name = 'lunch_days' and not exists
     (select 1 from lunch_weeks where id = new.week_id and school_id = new.school_id) then
    raise exception 'Day belongs to a week of another school' using errcode = '23514';
  elsif tg_table_name = 'lunch_items' and not exists
     (select 1 from lunch_days where id = new.day_id and school_id = new.school_id) then
    raise exception 'Item belongs to a day of another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger lunch_days_school  before insert or update on lunch_days  for each row execute function assert_lunch_child_school();
create trigger lunch_items_school before insert or update on lunch_items for each row execute function assert_lunch_child_school();
create trigger lunch_items_media_school before insert or update on lunch_items
  for each row execute function assert_same_school_media('image_media_id');
```

## 3. `20260101002400_lunch_week_complete.sql`

Completeness is checked once at commit (after `publish_changes` applied everything). **Items have no `week_id`**: the week is resolved through the item's day, written as an explicit branch per table (the earlier `coalesce(new.week_id, new.id, ...)` shortcut does not work).

```sql
create function assert_lunch_week_complete() returns trigger
language plpgsql as $$
declare
  v_week uuid;
  v_days int;
  v_has_content boolean;
begin
  if tg_table_name = 'lunch_weeks' then
    v_week := coalesce(new.id, old.id);
  elsif tg_table_name = 'lunch_days' then
    v_week := coalesce(new.week_id, old.week_id);
  else
    select d.week_id into v_week from lunch_days d where d.id = coalesce(new.day_id, old.day_id);
  end if;

  -- week (or the item's day) is gone: nothing left to validate
  if v_week is null or not exists (select 1 from lunch_weeks where id = v_week) then
    return null;
  end if;

  select count(distinct weekday) into v_days from lunch_days where week_id = v_week;
  if v_days <> 5 then
    raise exception 'A lunch week needs exactly five days (Monday to Friday)' using errcode = '23514';
  end if;

  select exists (select 1 from lunch_days d where d.week_id = v_week and d.is_no_lunch)
      or exists (select 1 from lunch_items i join lunch_days d on d.id = i.day_id where d.week_id = v_week)
    into v_has_content;
  if not v_has_content then
    raise exception 'Add at least one meal, or mark days as No lunch' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger lunch_week_complete after insert or update on lunch_weeks
  deferrable initially deferred for each row execute function assert_lunch_week_complete();
create constraint trigger lunch_day_complete after insert or update or delete on lunch_days
  deferrable initially deferred for each row execute function assert_lunch_week_complete();
create constraint trigger lunch_item_complete after insert or update or delete on lunch_items
  deferrable initially deferred for each row execute function assert_lunch_week_complete();
```
Error messages are the exact copy from `07_DESIGN_SYSTEM.md` §10.3; the admin maps `errcode 23514` + message to the error summary card.

## 4. `20260101002500_lunch_editable_tables.sql`

Explicit inserts into `editable_tables` (same shape as the calendar migration):
- `('lunch_weeks', 'section', 'lunch', 'id', false, true)`
- `lunch_days` and `lunch_items`: section `lunch`, `is_child = true`, `has_archive = false`, `key_column = 'id'`

Copy the exact column list from `20260101002000_calendar.sql` so the new rows match.

## 5. `20260101002600_lunch_copy_week.sql`

`copy_lunch_week_to_draft(p_source uuid, p_target_monday date) returns uuid` — security definer, `set search_path = public`, `grant execute ... to authenticated`.

Steps:
1. Load the source week. It may be live, or a `create` pending in the caller's draft (read pending creates the same way `20260101001000_draft_record.sql` does; read that file first). Require `can_edit(school_id, 'lunch')`.
2. Require `p_target_monday` to be a Monday (`extract(isodow ...) = 1`), else `'The target date must be a Monday'`.
3. Fail with `'A menu already exists for that week'` (errcode 23514) if the target Monday exists live or among the caller's pending creates.
4. Build one `jsonb` array for `record_changes` (`[{op, table, row_id, field, value}]`, all-or-nothing):
   - one `create` `lunch_weeks` with fresh uuid, `week_start = p_target_monday`, `title`, `notes_md`, `copied_from_week_id = p_source`
   - five `create` `lunch_days` (fresh uuids, `week_id` = new week, `weekday` 1–5, `is_no_lunch` and `note` copied)
   - one `create` `lunch_items` per source item (fresh uuid, `day_id` = new day for that weekday; copy `name, description, kind, is_special, price, dietary_tags, image_media_id, sort_order`)
5. `link_dependencies` already makes the days depend on the week and the items on their day; nothing extra to do.
6. Return the new week id.

Extract the body into an internal helper `lunch_week_copy_changes(p_source uuid, p_target_monday date) returns jsonb` so the repeat RPC reuses it.

## 6. `20260101002700_lunch_repeat_week.sql`

`repeat_lunch_week_to_draft(p_source uuid, p_until date) returns jsonb` — same security settings and `can_edit` check.

```text
returns { "created": ["2026-11-23", ...], "skipped": ["2026-11-30", ...] }   -- Monday dates, ISO
```

Steps:
1. Source week as in the copy RPC. `p_until` must be after the source's `week_start`, else `'Pick a date after this week'`.
2. Target Mondays = `source.week_start + 7, +14, ...` while `<= date_trunc('week', p_until)::date`. If more than `LUNCH_REPEAT_MAX_WEEKS` (26), fail with `'You can repeat a menu for at most 26 weeks at a time'`.
3. For each Monday: if a menu already exists (live or pending create in the caller's draft) add it to `skipped`; otherwise append `lunch_week_copy_changes(p_source, monday)` to a single batch and add the date to `created`.
4. Send the combined batch to `record_changes` once (all-or-nothing), so a failure leaves the draft untouched.
5. `copied_from_week_id` is always `p_source` (the repeated menu), not the previous copy.

The constant lives in SQL as a `private` function or a named literal at the top of the migration, mirrored by `LUNCH_REPEAT_MAX_WEEKS` in `packages/domain` (domain ticket 10).

## 7. After the migrations
`pnpm db:reset`, then `pnpm db:types`. Do not edit `backend/types/database.types.ts` by hand.

## Current-week rule (used by ticket 19)
Monday of the current week in the school's timezone; on Saturday/Sunday prefer next week if published, else last week ("Last week's menu"). Implemented as `public_api.get_current_lunch_week(slug)` in ticket 19.
