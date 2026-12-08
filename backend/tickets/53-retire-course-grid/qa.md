# QA

- [ ] With a pending draft change on `course_cells` or on a person, `supabase migration up` stops with the "Publish or discard" message and changes nothing.
- [ ] With no pending changes, both migrations apply.
- [ ] `course_levels`, `course_subjects`, `course_cells` and their public views no longer exist.
- [ ] `people.division` and the `person_division` type no longer exist; `public_api.people` still returns `division_id` and `division_name`.
- [ ] The admin Academics and People pages, and the Sunland Home, About and Academics pages, load without errors.
- [ ] Review & publish and the activity feed still open for drafts that touched the old tables (or the owner's chosen alternative is in place).
- [ ] `pnpm -r typecheck` passes; no code references `PersonDivision` or the course grid.
- [ ] `docs/schema.md` no longer mentions the grid tables or the enum.
