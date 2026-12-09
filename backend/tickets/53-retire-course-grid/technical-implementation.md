# Technical implementation

Run this ticket last: after admin 83 to 87 and site 23 and 24 are merged and deployed.

## `backend/supabase/migrations/20260101007700_retire_course_grid.sql`
1. Refuse while a pending draft change touches `course_levels`, `course_subjects` or `course_cells` ("Publish or discard pending course grid changes before this migration").
2. Drop `public_api.course_cells`, `course_subjects`, `course_levels`.
3. Delete the grid rows from `draft_changes` (any state), `editable_field_overrides` and `editable_tables`. Decided: history is not kept. Restore could not re-apply a change to a dropped table, no production database exists yet, and the local DB has no such rows. `activity_log` has no foreign key: old entries stay and read as "an item".
4. Drop the three tables and `assert_course_cell_school()`.

## `backend/supabase/migrations/20260101007800_drop_person_division.sql`
1. Refuse while a pending draft change updates `people.division`. Other pending people changes do not block: a pending new person has the `division` key stripped from `new_value` (publish inserts every key, so it would hit the dropped column).
2. Recreate `public_api.people` as in `20260101007600` without `p.division`; grant select to anon and authenticated.
3. Drop `people.division` and the `person_division` type.

## Domain and apps
- `packages/domain/src/enums`: remove `PersonDivision` and its `ENUM_PARITY` entry.
- `packages/domain/src/people`: remove `PERSON_DIVISION_LABELS` and `PersonDivisionSource`.
- `packages/domain/src/academics/`: remove `CourseLevel`, `CourseSubject`, `CourseCell`, the grid builder types, `buildCourseGrid`, `splitCourseItems`, and the unused `ACADEMICS_MAX_COLUMNS`, `ACADEMICS_WIDE_WARNING_ABOVE`, `ACADEMICS_LONG_LIST`.
- `apps/admin/src/services/people/people.types.ts`, `apps/sites/sunland/src/services/people/people.types.ts`: remove `division`.
- `apps/admin/src/pages/PeoplePage/PeoplePage.utils.ts` (`normalizePerson`) and `hooks/usePeoplePage.ts` (new staff no longer get `division: WholeSchool`).
- `apps/admin/src/services/activity/activity.constants.ts`: drop `course_levels` and `course_subjects` from `ACTIVITY_TITLE_COLUMNS` (the feed would query a dropped table).
- `pnpm -r typecheck` must pass with zero errors.

## Seeds (local only, `backend/seed-assets/` is gitignored)
- `academics/academics.sql`: keep the school day; drop the grid inserts.
- `people/people.sql`: insert the three divisions the ticket 52 backfill makes (Whole school, High school, Elementary), set `division_id` instead of `division`, then set the leaders.

## Docs and types
- `docs/schema.md`: remove the grid tables and the enum.
- `pnpm db:types`.

## Local database
`supabase migration up`. Never `db:reset` without asking.
