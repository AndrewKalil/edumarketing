-- Ticket 56-announcement-subtitle-welcome. One announcement per school can be the home welcome block.
-- Deferred, so one publish can clear the old one and set the new one in either order.

alter table announcements add column is_welcome boolean not null default false;

create function assert_single_welcome_announcement() returns trigger language plpgsql as $$
begin
  if new.is_welcome and new.archived_at is null and (
    select count(*) from announcements
    where school_id = new.school_id and is_welcome and archived_at is null
  ) > 1 then
    raise exception 'Only one announcement can be the home welcome. Remove it from the current one first.'
      using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger announcements_single_welcome
after insert or update of is_welcome, archived_at on announcements
deferrable initially deferred
for each row execute function assert_single_welcome_announcement();
