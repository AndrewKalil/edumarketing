-- Ticket 52-academics-structure. Read policies, audit, activity and draft registration.

select apply_content_policies('divisions', 'academics');
select apply_content_policies('grades', 'academics');
select apply_content_policies('course_categories', 'academics');
select apply_content_policies('courses', 'academics');
select apply_child_policies('course_grades', 'academics');

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('divisions',         'section', 'academics', 'id', false, true),
  ('grades',            'section', 'academics', 'id', false, true),
  ('course_categories', 'section', 'academics', 'id', false, true),
  ('courses',           'section', 'academics', 'id', false, true),
  ('course_grades',     'section', 'academics', 'id', true,  false);
