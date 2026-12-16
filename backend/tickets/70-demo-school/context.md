# Backend 70 — Demo school

## Parent
`tickets/81-admin-help/context.md`

## Why
Help screenshots must show a filled admin without any real school's data, people or colours.

## End state
- A fictional **Demo Academy** on staging with its own colours and content in every section.
- Three demo accounts: school admin, editor, coach (athletics and events).
- One submitted draft from the editor, so Approvals and Review have something to show.
- Sunland's data is unchanged.

## Builds on
- `backend/supabase/seed.dev.sql` (already has a local `demo-academy` school)
- `backend/seed-assets/` and `upload-seed-files.mjs`
- `docs/runbooks/first-staging-setup.md`

## References
`create_school` in `backend/supabase/migrations/20260101007100_create_school.sql` (the rows a new school needs).
