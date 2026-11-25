-- Ticket 39-athletics-editable-tables. Register teams and honours with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('teams',   'section', 'athletics', 'id', false, true),
  ('honours', 'section', 'athletics', 'id', false, true);
