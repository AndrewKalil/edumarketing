-- Ticket 11-uniforms. Register the uniform tables with the draft engine.
-- Options are children of the group: created and removed through the same draft changes.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('uniform_groups',  'section', 'uniforms', 'id', false, true),
  ('uniform_options', 'section', 'uniforms', 'id', true,  false);
