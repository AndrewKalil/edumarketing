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
