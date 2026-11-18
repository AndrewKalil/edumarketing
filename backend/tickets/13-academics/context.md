# Ticket 13 — Academics

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The Academics page has a course grid (subjects across grade bands) and the school-day timetable. The handoff stored grid rows as `cells text[]` that had to line up with a separate column table, so a typo or a missing cell silently shifted the whole row. Here every cell is a real row: `subject × level → text`.

## What you will have at the end
Migration `0013_academics.sql`: `course_levels` (columns of the grid), `course_subjects` (rows), `course_cells` (the intersection), `timetable_slots`.

## What this builds on
Tickets 04, 06.

## Key concepts
**Grid integrity.** `course_cells` has `(subject_id, level_id)` as its primary key and a trigger ensuring both belong to the same school. A missing cell is shown blank; no completeness rule, because not every subject exists at every level.

**Children vs parents.** Levels and subjects are parents (standard columns, status via archive). Cells are children of a subject and a level and follow them.

**Timetable times are text** (`7:45 am`), displayed as written.

## Affected files
- `backend/supabase/migrations/0013_academics.sql`
- `backend/supabase/tests/database/0013_academics.test.sql`

## References
- `docs/schema.md` §2.9
- `sunland-website-project/supabase/schema.sql` lines 340–366
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.5, §11.15
- `sunland-website-project/content/sunland-seed.json` (`courses`, `timetable`)
- `sunland-design-pdfs/01_public-site/05_academics.pdf`
