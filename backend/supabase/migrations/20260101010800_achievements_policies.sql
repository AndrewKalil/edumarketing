-- Ticket 64-achievements. Policies, audit, same-school photo and the featured limit.

select apply_content_policies('achievements', 'academics');

create trigger achievements_media_school before insert or update on achievements
  for each row execute function assert_same_school_media('image_media_id');

-- At most 3 live featured achievements per school (ACHIEVEMENTS_FEATURED_MAX in packages/domain).
-- Checked at commit, not per statement: swapping the featured one is two draft changes that publish
-- applies one at a time.
create function assert_achievements_featured_max() returns trigger language plpgsql as $$
begin
  if (select count(*) from achievements
        where school_id = new.school_id and is_featured and archived_at is null) > 3 then
    raise exception 'new row for relation "achievements" violates check constraint "featured_max"'
      using errcode = '23514', constraint = 'featured_max';
  end if;
  return null;
end $$;
create constraint trigger featured_max after insert or update on achievements
  deferrable initially deferred for each row execute function assert_achievements_featured_max();
