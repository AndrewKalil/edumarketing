# Ticket 06 — Admin foundation

## Why this ticket exists
The admin shell everything else plugs into: login, school selection, sidebar, role-aware navigation, per-school theming and a dashboard per role.

## Goals
- Auth with login states, invite acceptance, deactivated-user handling
- `TenantProvider` with school picker/switcher and membership
- App shell: pinned crest header and bottom block, scrolling menu in between
- Navigation and route guards driven by `packages/domain` permissions
- antd theme from `deriveTheme(school)`
- Dashboards for platform admin, school admin, editor and section editors; first-run checklist

## Scope
In: `apps/admin` shell and dashboards. Out: draft workflow (ticket 07) and content screens (ticket 08).

## What this builds on
Tickets 01, 02, 04.

## Children (all under `apps/admin/tickets/`)
`00-app-setup`, `01-auth-login-states`, `02-tenant-school-picker`, `03-app-shell-sidebar`, `04-role-nav-permissions`, `05-admin-theming` (moved to `tickets/50-school-colours`), `06-dashboards-per-role`, `07-first-run-checklist`

## References
- `sunland-design-pdfs/03_admin/01_login-states.pdf` … `07_dashboard-first-run.pdf`, `23_system-states.pdf`, `24_phone-gallery.pdf`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §7, §8, §9, §11.1–11.3
- Patterns: `../skool-kit`, `../indubiss-kit` (TenantProvider), `~/.claude/knowledge_center/frontend/12-providers.md`, `13-data-fetching.md`
