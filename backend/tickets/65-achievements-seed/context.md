# Backend 65 — Achievements seed

## Parent
`tickets/71-achievements/context.md`

## Why
The owner supplied ten Facebook posts with photos (2026-12-10) and asked for them to be organised as academic achievements and athletic honours, plus any outside recognition of Sunland found on the web.

## End state
- 7 academic achievements with cropped photos (3 featured: Laws of Life, Junior Minister of Tourism, Battle of the Brains) and 1 sourced from a news report (no photo).
- 3 athletic honours added to the existing honours seed, linked to their teams.
- Year labels use the school-year form (`2025–2026`, `2026–2027`, `2014–2015`). The four older honours keep their plain years (owner-approved earlier).
- Wording is only what the posts or reports state. Nothing invented. The school confirms in onboarding.

## Builds on
`backend/seed-assets/athletics/` pattern (SQL + files manifest + `pnpm seed:files`), `backend/tickets/64-achievements`.
