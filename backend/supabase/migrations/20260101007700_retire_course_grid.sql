-- Ticket 53-retire-course-grid. The course grid is replaced by divisions, grades and courses (ticket 52).

do $$
begin
  if exists (select 1 from draft_changes
             where state = 'pending' and table_name in ('course_levels', 'course_subjects', 'course_cells')) then
    raise exception 'Publish or discard pending course grid changes before this migration';
  end if;
end $$;

drop view public_api.course_cells;
drop view public_api.course_subjects;
drop view public_api.course_levels;

-- Finished drafts keep their other history; their grid rows go, since Restore could not re-apply them.
-- activity_log has no foreign key: old entries stay and read as "an item".
delete from draft_changes where table_name in ('course_levels', 'course_subjects', 'course_cells');
delete from editable_field_overrides where table_name in ('course_levels', 'course_subjects', 'course_cells');
delete from editable_tables where table_name in ('course_levels', 'course_subjects', 'course_cells');

drop table course_cells;
drop table course_subjects;
drop table course_levels;
drop function if exists assert_course_cell_school();
