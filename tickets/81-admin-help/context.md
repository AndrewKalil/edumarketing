# 81 — Help page in the admin

## Summary
A **Help** page in the admin with how-to guides. Each person sees only the guides for what their role allows. Guides have numbered steps and screenshots taken from a fictional demo school.

## Why
School admins, editors, section editors and platform admins see different screens and follow different rules (saving to a draft, submit or publish, archive or delete). Nothing in the app explains this today.

## Decisions (owner, 2026-12-16)
- Guides are typed constants in the admin code. Same for every school. No database table.
- Entry points: a **Help** sidebar item (Manage group, every role) and a Help link in the user menu.
- Guides outside the person's role are hidden. A "Your access" card says their role and what to ask a school admin for.
- Guides have screenshots from a demo school on staging, captured by driving the browser on the owner's PC. Never Sunland's data or colours.
- No edit-lock guides: the lock was removed (`apps/admin/tickets/35-remove-edit-lock`).

## Children, in build order
| # | Area | Ticket | Folder |
|---|---|---|---|
| 1 | Domain | Help navigation item | `packages/domain/tickets/33-help-navigation` |
| 2 | Admin | Help page and guide text | `apps/admin/tickets/114-help-page` |
| 3 | Backend | Demo school and demo users | `backend/tickets/70-demo-school` |
| 4 | Admin | Screenshots | `apps/admin/tickets/115-help-screenshots` |

## Not included
Editing guides in the app, "?" links on each page, video, translations.

## Builds on
- `packages/domain/src/permissions/`
- `apps/admin/tickets/88-google-apps-restyle` (sheet look)
- `apps/admin/src/pages/ProfilePage/AccessCard/`
