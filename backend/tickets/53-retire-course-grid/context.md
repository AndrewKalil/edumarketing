# Backend 53 — Retire the course grid and the person division enum

## Parent
`tickets/60-academics-structure/context.md`

## Why
Once the admin (83 to 87) and the Sunland site (23, 24) read divisions, grades and courses, nothing uses the course grid or `people.division`. Keeping them invites edits that the website no longer shows.

## End state
- `course_levels`, `course_subjects`, `course_cells`, their public views and their `editable_tables` rows are gone.
- `people.division` and the `person_division` type are gone; `public_api.people` no longer returns `division`.
- `PersonDivision`, `PERSON_DIVISION_LABELS` and `PersonDivisionSource` are removed from `packages/domain`, and from both apps' service types.
- The migration refuses to run while a draft still holds pending changes to the retired tables or to `people`.

## Builds on
- `backend/tickets/52-academics-structure`, and every app child of the parent being merged.
- `backend/supabase/migrations/20260101004400_academics_tables.sql`, `20260101004600_academics_editable_tables.sql`, `20260101005500_public_api_pages.sql`, `20260101003300_people_tables.sql`.

## References
- `docs/schema.md`
