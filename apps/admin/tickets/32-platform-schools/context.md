# Ticket 32 — Platform: schools

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The platform admin creates and manages schools: plan, domains, brand, crest, first admin, and the danger zone. These screens live outside any school and use the neutral platform theme.

## What you will have at the end
Schools list (name, plan, domain, storage, status, last publish), **Create school** wizard (details → brand with live preview and wordmark → first admin and first school year → confirm → success), school detail (plan, primary domain, links into the school's Settings/Users/Activity, danger zone: turn off or on the website). Platform screens get their own small shell (`PlatformShell`), not the school shell.

## What this builds on
Tickets 02–05, 14, 27 (`BrandPreview` and `ColourField` moved from the Settings Brand card to `~components` for reuse); backend 31 (`create_school`, `set_school_active`, `platform_school_overview`; built as row 16a), 23 (invite).

## Key concepts
**Platform writes are direct** (not drafts): schools, plans, domains, activation. Content for a new school is entered by its own admins afterwards.

**Create flow.** Brand step reuses the Brand card with the same preview and `deriveTheme`; the wizard computes `theme_tokens`; `create_school` runs atomically; then `invite-user` sends the first admin's invitation (role `school_admin`); the success screen shows the school's URL and a reminder that the site rebuilds in about 5 minutes.

**Danger zone.** "Turn off website" (`set_school_active(false)`) with a confirmation that names the consequence (the public site stops showing this school). No delete in the UI.

**Crest is not in the wizard.** An image needs the school's id for its storage path, and the school does not exist until the last step. The school uploads its crest in Settings → School logo; the success screen and the detail page point there. Brand colours on the detail page are likewise edited in the school's Settings (as a draft), not here.

**No platform shell existed.** The school shell needs a tenant, drafts and locks, so `/platform/*` renders inside `PlatformShell` (neutral sidebar, title and actions bar) guarded by `PlatformRoute` (platform admins only, others get Forbidden).

## Affected files
`src/pages/{SchoolsPage,CreateSchoolPage,SchoolDetailPage}/*`, `src/components/PlatformShell/*`, `src/routes/PlatformRoute/*`, `src/services/platform/*`, `src/components/{BrandPreview,ColourField}/*` (moved)

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.5, §11.24
- `sunland-design-pdfs/03_admin/02_dashboard-platform-admin.pdf`
- Backend `31-create-school-rpc`, `23-edge-invite-user`
