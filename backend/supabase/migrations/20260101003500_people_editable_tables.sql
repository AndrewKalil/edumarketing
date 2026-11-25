-- Ticket 37-people-editable-tables. Register people with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('people', 'section', 'people', 'id', false, true);
