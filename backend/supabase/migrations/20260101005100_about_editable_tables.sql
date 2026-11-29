-- Ticket 44-about-editable-tables. Register the About tables with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('about_reasons', 'section', 'about', 'id', false, true),
  ('history_items', 'section', 'about', 'id', false, true),
  ('principles',    'section', 'about', 'id', false, true);
