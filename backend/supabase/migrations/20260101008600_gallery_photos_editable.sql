-- Ticket 54-gallery. Register gallery photos with the draft engine.
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('gallery_photos', 'section', 'gallery', 'id', false, true);
