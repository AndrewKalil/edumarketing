-- Ticket 09-lunch. Register the lunch tables with the draft engine.
-- Days and items are children of the week: created and removed through the same draft changes.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('lunch_weeks', 'section', 'lunch', 'id', false, true),
  ('lunch_days',  'section', 'lunch', 'id', true,  false),
  ('lunch_items', 'section', 'lunch', 'id', true,  false);
