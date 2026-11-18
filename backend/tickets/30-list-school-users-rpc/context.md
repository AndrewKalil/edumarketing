# Ticket 30 — List school users (RPC)

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The Users screen shows each person's role, sections, **status** (Active, Invited, Invite expired, Turned off) and **last sign-in**. Last sign-in lives in `auth.users`, which browsers cannot read, and the status is derived from members plus invitations. One definer RPC returns exactly that, for school admins only.

## What you will have at the end
Migration `0026_list_school_users.sql` with `list_school_users(p_school uuid)` returning one row per member and per pending/expired invitation, with a derived `status`.

## What this builds on
Tickets 02, 03, 23.

## Key concepts
**Derived status.** `turned_off` = member inactive; `active` = member active; `invited` = invitation pending and not past `expires_at`; `invite_expired` = pending and past `expires_at` (the 24-hour link lifetime, ticket 23).

**Minimal exposure.** Returns name, email, role, sections, status, last sign-in, invited-by name; nothing else from `auth.users`. Callable only when `can_publish(school)`.

## Affected files
`backend/supabase/migrations/0026_list_school_users.sql`, `backend/supabase/tests/database/0026_list_school_users.test.sql`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.4, §11.19
- `sunland-design-pdfs/03_admin/19_users-and-invite.pdf`
