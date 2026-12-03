# Backend 50 — Sunland contact seed

## Parent
`tickets/52-linked-school-details`

## Why
A local database has no contact details for any school, so links and suggestions cannot be tried.

## End state
A local reset gives Sunland the phone, email, office hours and address from the handoff seed, placeholders included. No schema, policy or view change: `school_profiles` and `public_api.schools` already carry the columns.

## Builds on
Backend 05, 48, 49.

## References
`sunland-website-project/content/sunland-seed.json` (`school`), `backend/seed-assets/admissions/admissions.sql`
