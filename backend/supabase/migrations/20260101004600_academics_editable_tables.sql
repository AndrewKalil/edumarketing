-- Ticket 42-academics-editable-tables. Register the academics tables with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('course_levels',   'section', 'academics', 'id', false, true),
  ('course_subjects', 'section', 'academics', 'id', false, true),
  ('course_cells',    'section', 'academics', 'id', true,  false),
  ('timetable_slots', 'section', 'academics', 'id', false, true);
