# QA

- [x] With a pending draft change on `course_cells` or on `people.division`, `supabase migration up` stops with the "Publish or discard" message and changes nothing.
- [x] With no pending changes, both migrations apply.
- [x] `course_levels`, `course_subjects`, `course_cells` and their public views no longer exist.
- [x] `people.division` and the `person_division` type no longer exist; `public_api.people` still returns `division_id` and `division_name`.
- [ ] The admin Academics and People pages, and the Sunland Home, About and Academics pages, load without errors.
- [ ] Review & publish and the activity feed still open for drafts that touched the old tables (history rows deleted; activity entries read as "an item").
- [x] `pnpm -r typecheck` passes; no code references `PersonDivision` or the course grid.
- [x] `docs/schema.md` no longer mentions the grid tables or the enum.
