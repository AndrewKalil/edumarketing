-- Ticket 43-timetable-schedules. Register the schedules with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('timetable_schedules', 'section', 'academics', 'id', false, true);
