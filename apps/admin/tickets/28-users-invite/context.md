# Ticket 28 — Users and invitations

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
School admins decide who can do what. The screen lists people with role, sections and status, invites new staff, changes roles/sections, turns accounts off and on, and resends invitations, with every guard from the account edge cases.

## What you will have at the end
List (avatar, name, email, role, section chips, status: Active / Invited / Invite expired / Turned off, last sign-in); Invite dialog (email, name, role radio cards, sections grid for section editors); Edit panel (role, sections, Turn off/on, Resend invite); empty "It's just you so far".

## What this builds on
Tickets 02–04; backend 23 (`invite-user`, `deactivate-user`), 30 (`list_school_users`).

## Key concepts
**Users are not drafts.** Access management writes directly (school admin only): changing roles and sections updates `school_members`/`member_sections`; invites and deactivation go through the edge functions. These changes apply immediately because they are security, not content.

**Guards (design §9.4):** the last active school admin cannot be demoted or turned off (disabled with "Every school needs at least one admin. Make someone else an admin first."); inviting an existing account adds them and says so; a section editor needs at least one section ("Choose at least one section, or make them an Editor."); a pending invite offers Resend; expired shows "Invite expired" + Resend.

**Link lifetime** (decided): invitations are valid for **24 hours**. Copy says "This invitation expired. Resend it." and the pending state says "Invited, valid for 24 hours".

## Affected files
`src/pages/UsersPage/*`, subcomponents `UsersTable`, `InviteDialog`, `UserPanel`, `RoleRadioCards`, `SectionsGrid`; services `users`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.1, §9.4, §11.19
- `sunland-design-pdfs/03_admin/19_users-and-invite.pdf`
- Backend `23-edge-invite-user`, `30-list-school-users-rpc`
