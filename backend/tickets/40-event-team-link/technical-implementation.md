# Backend ticket 40 — Technical implementation

One concern per migration, numbered after the latest (`20260101003900`).

## `20260101004000_event_team_link.sql`

```sql
-- Ticket 40-event-team-link. An athletics event can point at one team.

alter table events
  add column team_id uuid references teams(id) on delete set null;
create index on events (team_id);

-- The team must belong to the same school as the event.
create function assert_event_team_school() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from teams where id = new.team_id and school_id = new.school_id) then
    raise exception 'Team belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger events_team_school before insert or update on events
  for each row when (new.team_id is not null)
  execute function assert_event_team_school();

-- Only athletics events link a team. Checked at commit, not per statement: changing the category and clearing the
-- team are two draft changes that publish applies one at a time.
create function assert_event_team_category() returns trigger language plpgsql as $$
begin
  if exists (select 1 from events where id = new.id and team_id is not null and category <> 'athletics') then
    raise exception 'new row for relation "events" violates check constraint "event_team_needs_athletics"'
      using errcode = '23514', constraint = 'event_team_needs_athletics';
  end if;
  return null;
end $$;
create constraint trigger event_team_needs_athletics after insert or update on events
  deferrable initially deferred for each row execute function assert_event_team_category();
```

## Public API

- If `public_api.events` already exists in a migration, replace the view in a new migration so it selects `team_id`, and expose the team only when it is usable:
  ```sql
  case when t.id is not null and t.archived_at is null then e.team_id end as team_id
  ```
  with `left join teams t on t.id = e.team_id`.
- If the view is not built yet (backend ticket 19), add `team_id` (with the rule above) to that ticket's `create view public_api.events` instead and note it here. Check `backend/supabase/migrations` first.
- `public_api.teams` must be readable for the same school (athletics page already needs it).

## Draft engine

`events` is already registered. No change; `team_id` is a plain column the admin writes with `record_change`.

## Commands

```bash
pnpm db:reset
pnpm seed:files
pnpm db:types
```

## Rules

- Never edit `backend/types/database.types.ts` by hand.
- No tests for now (project override).
