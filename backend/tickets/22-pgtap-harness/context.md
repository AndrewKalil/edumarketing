# Ticket 22 — pgTAP harness and fixtures

## Parent
`tickets/01-db-core/context.md`

## Why this ticket exists
The owner's bar is "100% sure it works before prod" and "no spaghetti". For a database-centred design, tests are what carries that promise. This ticket builds the harness once so every migration ticket ships its tests from day one.

**Build this right after tickets 01–02; tickets 03 onward use it.**

## What you will have at the end
- `backend/supabase/tests/support/helpers.sql` with `tests.*` helper functions
- Fixture builder creating two schools and one user per role
- Conventions: file naming, one `plan()` per file, every file in a rolled-back transaction
- `pnpm db:test` runs everything; CI will run it (ticket 27)

## What this builds on
Tickets 00 and 02 (needs `school_members`).

## Key concepts
**Fixtures.** `school_a` (Sunland-like) and `school_b`. Users: `pa` (platform admin), `admin_a`, `editor_a`, `lunch_a` (section editor: lunch), `coach_a` (section editor: athletics + events), `admin_b`, `outsider` (no membership). Same set reused by every test file.

**Acting as a user.** Tests switch identity with `set local role authenticated` plus `request.jwt.claims`, so RLS runs exactly as in production. Anonymous: `set local role anon`.

## Open item to verify first
`supabase test db` runs `pg_prove` on `supabase/tests/**/*.sql`. Confirm that psql's `\ir ../support/helpers.sql` resolves relative to the including test file. If it does not, move the helper definitions into a file that every test begins with using the supported include mechanism of your CLI version, and record the decision in this ticket.

## Affected files
- `backend/supabase/tests/support/helpers.sql`
- `backend/supabase/tests/support/fixtures.sql`
- `backend/supabase/tests/database/README.md`

## References
- `docs/schema.md` §2.3 (roles)
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §12 (RLS test requirements)
- pgTAP docs for `is`, `ok`, `throws_ok`, `lives_ok`, `results_eq`
