# Ticket 04 — Content conventions

## Parent
`tickets/01-db-core/context.md`

## Why this ticket exists
Every content table needs the same standard columns, audit stamping, activity logging and read policy. Instead of repeating that in 20 migrations (or hiding it in a `do $$` generator), this ticket defines the pieces once and exposes one **explicit** call per table: `select apply_content_policies('events', 'events');`.

## What you will have at the end
Migration `0004_content_conventions.sql`:
- `stamp_audit_columns()` trigger function (updated_at, created_by/updated_by, published_at)
- `log_activity()` trigger function (writes `activity_log`, defined in ticket 16; this ticket creates a stub table-independent function that is wired once 16 lands)
- `apply_content_policies(tbl regclass, section section_key)` and `apply_child_policies(tbl regclass, section section_key)`
- Documented convention: **live content tables have no client write policies**

## What this builds on
Tickets 01–03.

## Key concepts
**Live tables are read-only to clients.** Authenticated members get a `select` policy only. Writes come from `publish_changes()` (ticket 18), a security-definer function. This is what makes "drafts never leak to the site" and "only admins publish" structural rather than a convention.

**Who is the actor?** `publish_changes()` applies another person's change. It sets a transaction-local setting `app.actor_id` to the change's author before each write; the stamp trigger prefers it over `auth.uid()`, so `created_by` is the editor and not the admin who pressed Publish.

**Standard columns** (parents): `id, school_id, sort_order, archived_at, published_at, created_at, created_by, updated_at, updated_by`. Child tables get only `id, school_id, sort_order` and follow their parent.

## Affected files
- `backend/supabase/migrations/0004_content_conventions.sql`
- `backend/supabase/tests/database/0004_content_conventions.test.sql`
- `backend/supabase/tests/support/conventions.sql` (a throwaway table used by the test)

## References
- `docs/schema.md` §2.2 (rules), §2.11 (publish flow)
- `sunland-website-project/supabase/schema.sql` lines 94–97, 474–511, 573–597 (original generator, which this replaces)
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.3 (activity)
