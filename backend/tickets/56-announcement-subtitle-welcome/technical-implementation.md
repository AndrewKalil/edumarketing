# Technical implementation

Two migrations, one concern each (numbers continue after `20260101009200`).

## `20260101009300_announcement_subtitle.sql`
```sql
alter table announcements add column subtitle text;
alter table announcements add constraint announcements_subtitle_not_blank
  check (subtitle is null or trim(subtitle) <> '');
```

## `20260101009400_announcement_welcome.sql`
```sql
alter table announcements add column is_welcome boolean not null default false;

create function assert_single_welcome_announcement() returns trigger language plpgsql as $$
begin
  if new.is_welcome and new.archived_at is null and (
    select count(*) from announcements
    where school_id = new.school_id and is_welcome and archived_at is null
  ) > 1 then
    raise exception 'Only one announcement can be the home welcome. Remove it from the current one first.' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger announcements_single_welcome
after insert or update of is_welcome, archived_at on announcements
deferrable initially deferred
for each row execute function assert_single_welcome_announcement();
```
Deferred so one publish can clear A and set B in either order.

## Public view
`create or replace view public_api.announcements` with `a.subtitle` and `a.is_welcome` appended as the last columns (Postgres cannot reorder existing view columns). Take the latest definition: `grep -l "view public_api.announcements" backend/supabase/migrations/*`. Put the view change in the second migration only if the first has no view change; otherwise one concern each: view replacement in its own `20260101009500_announcement_public_view_welcome.sql`.
If `record_change` / `publish_changes` allow-list columns, add both.

## After
- `pnpm db:reset`, then `pnpm db:types` (never hand-edit generated types).
- `docs/schema.md` §2.6: add both columns and the one-welcome rule.
- Tests paused (project rule): no pgTAP.
