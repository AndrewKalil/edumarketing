-- Ticket 41-admissions-editable-tables. Register the admissions tables with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('admission_steps',    'section', 'admissions', 'id', false, true),
  ('admission_dates',    'section', 'admissions', 'id', false, true),
  ('fees',               'section', 'admissions', 'id', false, true),
  ('required_documents', 'section', 'admissions', 'id', false, true);
