# Ticket 02 — Tenancy and access tables

## Parent
`tickets/01-db-core/context.md`

## Why this ticket exists
Everything belongs to a school, and staff reach a school through a membership with a role. Three small tables answer three different questions: `profiles` (who is this person), `school_members` (what can they do at this school), `platform_admins` (are they above all schools).

## What you will have at the end
Migration `0002_tenancy_access.sql`:
- `schools` (identity core only; the rest is ticket 05), `school_domains`
- `profiles` (auto-created from `auth.users` by trigger)
- `platform_admins` (no write policy of any kind)
- `school_members`, `member_sections`
- `invitations`
- RLS enabled on all of them, with policies written explicitly

## What this builds on
Tickets 00 and 01.

## Key concepts
**Why three tables for people.** A person who coaches at two schools has one profile, two memberships. A platform admin is not a member of every school; they sit above them. The platform-admin flag is its own table with **no** insert/update/delete policy, so no client can ever grant it; only migrations or the service key can.

**Why `profiles`.** `auth.users` is not readable from the apps. `profiles` is the readable copy of name and email, kept in sync by a trigger.

**Why `member_sections` is a join table.** Section grants are validated by the enum and queryable ("who can edit lunch?").

**Constraint worth remembering.** A `section_editor` must have at least one section; an `editor`/`school_admin` must have none. Enforced by a deferred constraint trigger (`07_DESIGN_SYSTEM.md` §9.4).

## Affected files
- `backend/supabase/migrations/0002_tenancy_access.sql`
- `backend/supabase/tests/database/0002_tenancy_access.test.sql`

## References
- `docs/schema.md` §2.3 (ER + permission flow)
- `sunland-website-project/supabase/schema.sql` lines 31–91, 554–571
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.1, §9.4 (account edge cases: last admin cannot be removed)
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.2, §5.3
