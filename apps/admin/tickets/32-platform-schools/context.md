# Ticket 32 — Platform: schools

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The platform admin creates and manages schools: plan, domains, brand, crest, first admin, and the danger zone. These screens live outside any school and use the neutral platform theme.

## What you will have at the end
Schools list (name, plan, domain, storage, status), **Create school** wizard (details → brand with live preview → crest/wordmark → first admin → confirm), school detail (plan, domains, brand, crest, activity link, danger zone: turn off site), plan changes.

## What this builds on
Tickets 02–05, 14, 27 (Brand card reuse); backend 31 (`create_school`, `set_school_active`), 23 (invite).

## Key concepts
**Platform writes are direct** (not drafts): schools, plans, domains, activation. Content for a new school is entered by its own admins afterwards.

**Create flow.** Brand step reuses the Brand card with the same preview and `deriveTheme`; the wizard computes `theme_tokens`; `create_school` runs atomically; then `invite-user` sends the first admin's invitation (role `school_admin`); the success screen shows the school's URL and a reminder that the site rebuilds in about 5 minutes.

**Danger zone.** "Turn off website" (`set_school_active(false)`) with a confirmation that names the consequence (the public site stops showing this school). No delete in the UI.

## Affected files
`src/pages/platform/{SchoolsPage,CreateSchoolPage,SchoolDetailPage}/*`, services `platform`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.5, §11.24
- `sunland-design-pdfs/03_admin/02_dashboard-platform-admin.pdf`
- Backend `31-create-school-rpc`, `23-edge-invite-user`
