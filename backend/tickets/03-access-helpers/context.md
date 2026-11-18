# Ticket 03 — Access helpers and policies

## Parent
`tickets/01-db-core/context.md`

## Why this ticket exists
Every permission in the system reduces to four questions asked in SQL: is this a platform admin, is this user a member, do they hold one of these roles, can they edit this section. Writing them once as small, security-definer, tested functions means policies stay one line long and cannot drift.

## What you will have at the end
Migration `0003_access_helpers.sql`:
- `is_platform_admin()`, `is_member(school)`, `has_role(school, roles)`, `can_edit(school, section)`, `can_publish(school)`
- RLS policies for the seven tenancy tables from ticket 02
- A pgTAP matrix proving each helper for every role in two schools

## What this builds on
Tickets 01 and 02.

## Key concepts
**Why security definer.** Policies on `school_members` would recurse if helpers read it as the caller. Definer functions read it as the owner with a pinned `search_path`, avoiding recursion and search-path hijacks.

**`can_edit` vs `can_publish`.** Editing writes into a draft (ticket 18's `record_change`). Publishing writes live content. Only `can_publish` (school admin or platform admin) may do the second.

**Volatility.** `stable` so Postgres may cache within a statement; policies call these per row.

## Affected files
- `backend/supabase/migrations/0003_access_helpers.sql`
- `backend/supabase/tests/database/0003_access_helpers.test.sql`

## References
- `docs/schema.md` §2.3 (permission flow chart and role table)
- `sunland-website-project/supabase/schema.sql` lines 443–469 and 561–571
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.1–9.3
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.4
