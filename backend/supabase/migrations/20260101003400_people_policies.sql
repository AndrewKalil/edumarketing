-- Ticket 10-people-athletics (people part). Read policy, audit/activity, consent stamp, same-school guards.

select apply_content_policies('people', 'people');

-- Who recorded consent, and when. The client never sends consent_recorded_by.
create function stamp_consent() returns trigger language plpgsql as $$
begin
  if new.consent_recorded_at is not null
     and (tg_op = 'INSERT' or old.consent_recorded_at is distinct from new.consent_recorded_at) then
    new.consent_recorded_by := coalesce(new.consent_recorded_by, current_actor());
  end if;
  if new.consent_recorded_at is null then
    new.consent_recorded_by := null;
  end if;
  return new;
end $$;

create trigger people_consent before insert or update on people
  for each row execute function stamp_consent();
create trigger people_media_school before insert or update on people
  for each row execute function assert_same_school_media('image_media_id');

-- A student's school year must belong to the same school.
create function assert_person_school_year() returns trigger language plpgsql as $$
begin
  if new.school_year_id is not null and not exists (
     select 1 from school_years where id = new.school_year_id and school_id = new.school_id) then
    raise exception 'School year belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;

create trigger people_school_year before insert or update on people
  for each row execute function assert_person_school_year();
