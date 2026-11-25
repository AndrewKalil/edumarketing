-- Ticket 38-athletics-tables. Policies, audit and same-school guards.

select apply_content_policies('teams', 'athletics');
select apply_content_policies('honours', 'athletics');

create trigger teams_media_school before insert or update on teams
  for each row execute function assert_same_school_media('image_media_id');

-- The coach must be a staff member of the same school.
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

-- An honour's team must belong to the same school.
create function assert_honour_team() returns trigger language plpgsql as $$
begin
  if new.team_id is not null and not exists (
     select 1 from teams where id = new.team_id and school_id = new.school_id) then
    raise exception 'Team belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger honours_team before insert or update on honours
  for each row execute function assert_honour_team();
