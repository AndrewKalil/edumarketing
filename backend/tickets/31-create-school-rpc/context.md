# Ticket 31 — Create school (RPC)

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The platform admin creates a new school in one step: identity, brand, domain, first school year, empty profile, and the first admin's invitation. Creating a tenant touches several tables and must be atomic and platform-only, so it is one RPC (the first admin's invite email is sent afterwards by the `invite-user` function).

## What you will have at the end
Migration `0027_create_school.sql` with `create_school(...)` (platform admin only) and `set_school_active(school, bool)`; a unique-slug and unique-hostname guard with friendly errors.

## What this builds on
Tickets 02, 05; 23 (invite).

## Key concepts
**Writes live tables directly.** Creating a tenant is a platform operation, not content, so it bypasses drafts (platform admins only; school admins cannot call it).

**What it creates.** `schools`, `school_profiles` (empty), `school_branding` (colours + tokens supplied by the admin app, computed with `deriveTheme`), `school_years` (current), `school_domains` (primary), `rebuild_state`, an empty site version `0`.

**Danger zone.** `set_school_active(false)` removes the school from every public view (ticket 19). Deleting a school is not offered through the app (a deliberate manual, backed-up operation).

## Affected files
`backend/supabase/migrations/0027_create_school.sql`, `backend/supabase/tests/database/0027_create_school.test.sql`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.5 (platform admin), §11.24
- Backend `02-tenancy-access`, `05-school-identity`, `25-edge-trigger-rebuild`
