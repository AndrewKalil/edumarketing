-- Ticket 67-honours-photo-featured. Honours get a description, a photo and a featured flag, like achievements.
-- team_id is untouched. Existing rows keep working: description and photo null, not featured.

alter table honours
  add column description     text,
  add column image_media_id  uuid references media(id) on delete set null,
  add column is_featured     boolean not null default false;

create trigger honours_media_school before insert or update on honours
  for each row execute function assert_same_school_media('image_media_id');

-- At most 3 live featured honours per school (HONOURS_FEATURED_MAX in packages/domain).
-- Checked at commit, not per statement: swapping the featured one is two draft changes that publish
-- applies one at a time.
create function assert_honours_featured_max() returns trigger language plpgsql as $$
begin
  if (select count(*) from honours
        where school_id = new.school_id and is_featured and archived_at is null) > 3 then
    raise exception 'Only 3 honours can be featured on the website. Turn one off first.'
      using errcode = '23514', constraint = 'featured_max';
  end if;
  return null;
end $$;
create constraint trigger featured_max after insert or update on honours
  deferrable initially deferred for each row execute function assert_honours_featured_max();
