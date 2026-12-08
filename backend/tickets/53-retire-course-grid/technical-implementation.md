# Technical implementation

Run this ticket last: after admin 83 to 87 and site 23 and 24 are merged and deployed.

## `backend/supabase/migrations/20260101007700_retire_course_grid.sql`
```sql
-- Ticket 53-retire-course-grid. The course grid and the fixed division enum are replaced by
-- divisions, grades and courses (ticket 52).
do $$
begin
  if exists (select 1 from draft_changes
             where state = 'pending'
               and (table_name in ('course_levels', 'course_subjects', 'course_cells')
                    or (table_name = 'people' and (field = 'division' or op <> 'update')))) then
    raise exception 'Publish or discard pending course grid and people changes before this migration';
  end if;
end $$;

drop view public_api.course_cells;
drop view public_api.course_subjects;
drop view public_api.course_levels;

-- Finished drafts keep their history rows; drop those rows' references first.
delete from draft_changes where table_name in ('course_levels', 'course_subjects', 'course_cells');
delete from editable_tables where table_name in ('course_levels', 'course_subjects', 'course_cells');

drop table course_cells;
drop table course_subjects;
drop table course_levels;
drop function if exists assert_course_cell_school();
```
Before writing the `delete from draft_changes`, check whether published history must be kept (activity feed, Review & publish "Restore"). If it must, ask the owner; the alternative is keeping the three `editable_tables` rows and only dropping the tables (history then shows rows that no longer exist).

## `backend/supabase/migrations/20260101007800_drop_person_division.sql`
```sql
-- Ticket 53-retire-course-grid. people.division_id (ticket 52) replaces the enum.
drop view public_api.people;
alter table people drop column division;
drop type person_division;
```
Then recreate `public_api.people` with the definition from 52's `20260101007600_public_api_academics_structure.sql` minus `p.division`, and re-grant select to anon and authenticated.

## Domain and apps
- `packages/domain/src/enums`: remove `PersonDivision`.
- `packages/domain/src/people/people.constants.ts`: remove `PERSON_DIVISION_LABELS`.
- `packages/domain/src/people/people.types.ts`: remove `PersonDivisionSource`.
- `packages/domain/src/academics/`: remove `CourseLevel`, `CourseSubject`, `CourseCell`, the grid builder types and helpers, and `ACADEMICS_MAX_COLUMNS` / `ACADEMICS_WIDE_WARNING_ABOVE` if unused.
- `apps/admin/src/services/people/people.types.ts`, `apps/sites/sunland/src/services/people/people.types.ts`: remove `division`.
- `pnpm -r typecheck` must pass with zero errors.

## Docs and types
- `docs/schema.md`: remove the grid tables and the enum.
- `pnpm db:types`.

## Local database
`supabase migration up`. Never `db:reset` without asking.
