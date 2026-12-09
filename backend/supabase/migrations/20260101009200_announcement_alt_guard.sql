-- Ticket 55-announcement-posts. A live announcement cannot carry a photo that still waits for a description.
-- Deferred, so alt text set in the same publish counts (same pattern as gallery_photos_alt_complete).

create function assert_announcement_alt_complete() returns trigger language plpgsql as $$
begin
  if new.archived_at is null and new.image_media_id is not null and exists
     (select 1 from media where id = new.image_media_id and alt_pending) then
    raise exception 'Add a description to the photo before publishing' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger announcements_alt_complete after insert or update of image_media_id, archived_at
on announcements deferrable initially deferred
for each row execute function assert_announcement_alt_complete();
