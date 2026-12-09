-- Ticket 54-gallery. Gallery photos. school_year_id null = evergreen. home_sort_order null = not pinned to the home mosaic.

-- Mirrored by GALLERY_HOME_PIN_LIMIT in packages/domain.
create function gallery_home_pin_limit() returns int language sql immutable as $$ select 5 $$;

create table gallery_photos (
  id               uuid primary key default gen_random_uuid(),
  school_id        uuid not null references schools(id) on delete cascade,
  image_media_id   uuid not null references media(id),
  category_id      uuid references gallery_categories(id) on delete set null,
  school_year_id   uuid references school_years(id) on delete set null,
  title            text,
  caption          text,
  taken_on         date,
  home_sort_order  int,
  sort_order       int not null default 0,
  archived_at      timestamptz,
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  created_by       uuid references auth.users(id),
  updated_at       timestamptz not null default now(),
  updated_by       uuid references auth.users(id),
  -- deferred so publish can reorder pins one field at a time
  constraint gallery_photos_home_order exclude using btree (school_id with =, home_sort_order with =)
    where (home_sort_order is not null and archived_at is null) deferrable initially deferred
);
create index on gallery_photos (school_id, school_year_id);
create index on gallery_photos (school_id, sort_order);

create trigger gallery_photos_media_school before insert or update on gallery_photos
for each row execute function assert_same_school_media('image_media_id');

-- No same-school guard exists for categories or years, so this table brings its own.
create function assert_same_school_gallery_refs() returns trigger language plpgsql as $$
begin
  if new.category_id is not null and not exists
     (select 1 from gallery_categories where id = new.category_id and school_id = new.school_id) then
    raise exception 'Category belongs to another school' using errcode = '23514';
  end if;
  if new.school_year_id is not null and not exists
     (select 1 from school_years where id = new.school_year_id and school_id = new.school_id) then
    raise exception 'School year belongs to another school' using errcode = '23514';
  end if;
  return new;
end $$;

create trigger gallery_photos_refs_school before insert or update on gallery_photos
for each row execute function assert_same_school_gallery_refs();

-- At most gallery_home_pin_limit() pinned photos per school, checked when the publish settles.
create function assert_gallery_pin_limit() returns trigger language plpgsql as $$
begin
  if new.home_sort_order is not null and new.archived_at is null and
     (select count(*) from gallery_photos
       where school_id = new.school_id and home_sort_order is not null and archived_at is null)
     > gallery_home_pin_limit() then
    raise exception 'Pin at most % photos to the home page', gallery_home_pin_limit()
      using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger gallery_photos_pin_limit after insert or update of home_sort_order, archived_at
on gallery_photos deferrable initially deferred
for each row execute function assert_gallery_pin_limit();

-- A photo cannot go live while its image still waits for a description. Deferred, so alt text set in the same
-- publish counts. (Replaces a publish_changes check: that function is not touched, so no copy can drift.)
create function assert_gallery_alt_complete() returns trigger language plpgsql as $$
begin
  if new.archived_at is null and exists
     (select 1 from media where id = new.image_media_id and alt_pending) then
    raise exception 'Add a description to every gallery photo before publishing' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger gallery_photos_alt_complete after insert or update of image_media_id, archived_at
on gallery_photos deferrable initially deferred
for each row execute function assert_gallery_alt_complete();
