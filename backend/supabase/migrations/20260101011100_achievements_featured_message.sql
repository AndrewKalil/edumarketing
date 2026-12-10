-- Ticket 64-achievements (fix forward). The featured limit said a raw constraint name; the review screen shows
-- this text to staff, so it now says what to do. Same rule, same error code.

create or replace function assert_achievements_featured_max() returns trigger language plpgsql as $$
begin
  if (select count(*) from achievements
        where school_id = new.school_id and is_featured and archived_at is null) > 3 then
    raise exception 'Only 3 achievements can be featured on the website. Turn one off first.'
      using errcode = '23514', constraint = 'featured_max';
  end if;
  return null;
end $$;
