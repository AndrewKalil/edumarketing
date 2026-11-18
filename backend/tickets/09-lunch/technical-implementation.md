# Ticket 09 — Technical implementation

## `0009_lunch.sql`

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

-- Completeness, checked once at commit (after publish_changes applied everything)
create function assert_lunch_week_complete() returns trigger
language plpgsql as $$
declare v_week uuid := coalesce(new.week_id, new.id, old.week_id);
        v_days int; v_has_content boolean;
begin
  if not exists (select 1 from lunch_weeks where id = v_week) then return null; end if;  -- week deleted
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

For `lunch_items` the trigger reads `new.week_id`, which does not exist on items. Resolve the week via the item's day (`select week_id from lunch_days where id = coalesce(new.day_id, old.day_id)`). Write that branch explicitly instead of the coalesce shortcut shown, and cover it with the "delete the last item" test.

## Current-week rule (used by ticket 19)
Monday of the current week in the school's timezone; on Saturday/Sunday prefer next week if published, else last week ("Last week's menu"). Implemented as `public_api.get_current_lunch_week(slug)` in ticket 19, tested there.

## Tests (`0009_lunch.test.sql`)
- Week starting on a Tuesday → rejected
- Two weeks with the same Monday → rejected
- Week with four days at commit → rejected; five days, all `is_no_lunch` → accepted; five days, one item → accepted; five days, no items and none no-lunch → rejected
- Deleting the only item of a week that has no no-lunch day → rejected at commit
- Day or item pointing across schools → rejected
- Negative price rejected
- Constraint triggers are deferred: inserting week, then days, then item in one transaction succeeds

## Draft engine hooks (deferred from ticket 18)
- Register the tables: `lunch_weeks` (section `lunch`, has_archive true), `lunch_days` and `lunch_items` (section `lunch`, is_child true, has_archive false), each with `key_column = 'id'`, as explicit inserts into `editable_tables`.
- `copy_lunch_week_to_draft(p_source uuid, p_target_monday date) returns uuid` (security definer, `search_path = public`, granted to `authenticated`). Requires `can_edit(school, 'lunch')`. Reads the source week, its 5 days and their items, then records, as the caller via `record_changes`, a `create` for a new week (`copied_from_week_id = p_source`), 5 `create` days (`is_no_lunch`, `note` copied) and a `create` per item, all with fresh uuids. Fails with "A menu already exists for that week" if the target Monday exists live or in the caller's pending creates. The new week appears as a draft the editor can inspect, edit, undo or restore.
