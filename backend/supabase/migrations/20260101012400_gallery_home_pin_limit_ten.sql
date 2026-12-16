-- The home mosaic shows ten photos, so a school may pin up to ten.
-- Mirrored by GALLERY_HOME_PIN_LIMIT in packages/domain.
create or replace function gallery_home_pin_limit() returns int language sql immutable as $$ select 10 $$;
