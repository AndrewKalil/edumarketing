# Backend 52 — Divisions, grades and courses

## Parent
`tickets/60-academics-structure/context.md`

## Why
The course grid (`course_levels`, `course_subjects`, `course_cells`) and the `person_division` enum cannot describe a school's real structure: who leads what, which grades exist, which grades a course is taught in, and per-grade books and curricula.

## End state
- New tables, all edited through drafts in the `academics` section:
  - `divisions`: a tree per school (`parent_id`), with leader title, leader person, optional photo override, description, show on site, order.
  - `grades`: belong to one division.
  - `course_categories`: per school, ordered.
  - `courses`: one category each; name, slug, description, optional photo, show on site, order.
  - `course_grades`: child rows linking a course to a grade, carrying that grade's `book_list` and `curriculum_document_id`.
- `people.division_id` references `divisions`, backfilled from the old enum. The enum column stays until backend 53.
- Public views for divisions, grades, categories, courses and course grades. `public_api.people` adds `division_id` and `division_name`.
- The course grid tables still exist (retired in backend 53, after the apps stop using them).

## Rules the database enforces
- A division's parent, leader, grades and photo belong to the same school.
- No cycles in the division tree.
- A division with active subdivisions or grades cannot be deleted or archived; move or archive them first.
- A hidden division is left out of `public_api.divisions`, and its own grades out of `public_api.grades`. Deeper levels are dropped by the site's tree builder (domain 23), so the whole subtree disappears from the website.
- A grade cannot be deleted while a course is linked to it.
- A course's category, grades and curriculum document belong to the same school.
- Course slugs are unique per school and URL-safe.
- Removing a grade from a course deletes that grade's book list and curriculum link with it.

## Builds on
- Draft engine: `backend/supabase/migrations/20260101000800_drafts.sql`, `20260101001300_draft_publish.sql`.
- Policies helpers `apply_content_policies` / `apply_child_policies` (used in `20260101004500_academics_policies.sql`).
- People: `20260101003300_people_tables.sql`. Public views: `20260101005300_public_api_core.sql`, `20260101005400_public_api_parents.sql`, `20260101005500_public_api_pages.sql`.

## References
- Canvas: https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
- `docs/schema.md` (academics and people sections)
