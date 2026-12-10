# Backend 63 — Person courses (teacher ↔ course link)

## Parent
`tickets/69-teachers-page/context.md`

## Why
Subjects taught were plain text inside the bio. A course renamed, hidden or removed left the bio wrong. A real link keeps the Teachers page in step with Academics without anyone editing two places.

## End state
- `person_courses` (`id`, `school_id`, `person_id`, `course_id`, unique pair), a child table of the `people` section, modelled on `course_grades`.
- Deleting a person or a course deletes its links (cascade). Archiving or hiding a course drops it from the public view; un-archiving brings it back.
- `public_api.person_courses` returns only links where the person is visible (as in `public_api.people`) and the course is visible (as in `public_api.courses`).
- Both rows must belong to the school of the link (deferred constraint trigger, same pattern as `assert_academics_same_school`).
- Seed: the "Teaches ..." line in `bio_md` is replaced by links. Seeded teachers' `bio_md` becomes null; each course name in the old line that matches a live course name creates a link. Names with no matching course (e.g. a FACTS subject the academics seed dropped) are listed in `SEED-DECISIONS.md` for the school, never invented as courses.
- Seeded teachers are shown on the website (`show_on_site = true`, owner decision 2026-12-10). Already applied to `teachers.sql` and the local database.

## Rules
- Registered in `editable_tables` (`is_child = true`, `has_archive = false`) and `apply_child_policies('person_courses', 'people')`; link create/delete go through `record_change()` and publish like any child row.
- Pending changes to `people.bio_md` for seeded teachers are not an issue: the seed runs on reset only.

## Builds on
`20260101007300_grades_courses_tables.sql` (child table + same-school trigger), `20260101007400_academics_structure_policies.sql`, `20260101007600_public_api_academics_structure.sql`, `20260101010400_public_api_people_bio.sql`, `backend/seed-assets/people/teachers.sql`.
