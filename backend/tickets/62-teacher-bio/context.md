# Backend 62 — Teacher bio

## Parent
`tickets/69-teachers-page/context.md`

## Why
`people` has no field for a description. One nullable text column is the whole schema change.

## End state
- `people.bio_md` (Markdown, nullable). Existing rows get null; nothing else about people changes.
- `public_api.people` returns it.
- A one-off, gitignored seed adds this year's teachers from FACTS with their name, role Teacher, and a bio line listing their subjects.

## Rules
- None new. `people` policies, draft registration and activity already cover any column of the table.

## Builds on
`20260101007500_people_division_id.sql` (guard pattern), `20260101007800_drop_person_division.sql` (current `public_api.people`), `backend/seed-assets/SEED-DECISIONS.md`, memory `facts-api-paging-unstable`.
