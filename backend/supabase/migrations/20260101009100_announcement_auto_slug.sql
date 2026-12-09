-- Ticket 55-announcement-posts. A blank slug is filled in, so a photo-only post needs no typed address.
-- Runs before the not-null check, so a draft create that omits the slug still inserts.

create function set_default_announcement_slug() returns trigger language plpgsql as $$
declare v_base text; v_slug text; v_n int := 1;
begin
  if new.slug is not null and trim(new.slug) <> '' then
    return new;
  end if;
  v_base := trim(both '-' from regexp_replace(lower(coalesce(new.title, '')), '[^a-z0-9]+', '-', 'g'));
  if v_base = '' then
    v_base := 'post-' || to_char(new.publish_at at time zone 'UTC', 'YYYYMMDD');
  end if;
  v_slug := v_base;
  while exists (select 1 from announcements where school_id = new.school_id and slug = v_slug and id <> new.id) loop
    v_n := v_n + 1;
    v_slug := v_base || '-' || v_n;
  end loop;
  new.slug := v_slug;
  return new;
end $$;

create trigger announcement_auto_slug before insert on announcements
  for each row execute function set_default_announcement_slug();
