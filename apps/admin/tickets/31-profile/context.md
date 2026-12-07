# Ticket 31 — Your profile

## Parent
`tickets/56-tier-two-launch/context.md` (row 5)

## Why this ticket exists
Everyone manages their own name and password, and can see their role and sections.

## What you will have at the end
Settings-pattern page: name (edits `profiles.full_name` and auth `user_metadata.full_name`, which the sidebar user block reads), email (read-only with the change-email flow via Supabase), password change, role and sections display (read-only), sign out of all devices.

## What this builds on
Tickets 01, 03; backend 02 (`profiles_update_self`).

## Key concepts
**Direct write, not a draft.** A person's own profile is not school content. Name changes use `profiles` (policy: self only).

**Password policy** matches the auth config (min 10 characters, `PASSWORD_FIELD` in `~constants`, same as reset/accept-invite). Changing email uses `updateUser({ email })` with a confirmation email (double confirm on).

## Affected files
`src/pages/ProfilePage/*`, services `profile`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.26
- Backend `02-tenancy-access`, `00-supabase-init` (auth config)
