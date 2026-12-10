-- Ticket 64-achievements. Register achievements with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('achievements', 'section', 'academics', 'id', false, true);
