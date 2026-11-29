-- Ticket 13-academics. Read policies, audit and activity for the academics tables.

select apply_content_policies('course_levels', 'academics');
select apply_content_policies('course_subjects', 'academics');
select apply_child_policies('course_cells', 'academics');
select apply_content_policies('timetable_slots', 'academics');
