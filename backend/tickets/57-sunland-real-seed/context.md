# 57 — Sunland real-data seed

## Parent
`tickets/64-sunland-real-seed`

## Why
See the parent. The seed files in `backend/seed-assets/` carry unverified handoff copy.

## End state
`pnpm db:reset` loads only real or owner-approved Sunland content. Placeholders stay as `[brackets]` where the owner chose to keep them (Admissions, bank, term midterm dates).

## Builds on
`backend/tickets/52-*`, `53-retire-course-grid`, `54-gallery`; `docs/schema.md` academics tables.

## References
`backend/seed-assets/SEED-DECISIONS.md`
