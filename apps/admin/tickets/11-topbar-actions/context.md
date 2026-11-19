# 11 — Topbar actions slot + title badge + de-duplicate header

## Parent

`tickets/34-admin-edit-ux/`

## Why

Page titles appear twice: in the breadcrumb and again as a large `<h1>` in the page body. Primary actions ("New event") and status badges scroll away with the content. The sticky topbar has room for these.

## End state

- A new `TopBarActionsProvider` (admin-local) allows any page pattern to push primary actions into the topbar via `useSetTopBarActions`.
- Status/count badges appear next to the breadcrumb's current label via `useSetTitleBadge` (wraps `usePageTitle().setTitleAdornment`).
- `EditPage`, `ListPage`, `BoardPage`, `SettingsPage` no longer render a redundant in-content title; each pushes its actions/badge up to the topbar/breadcrumb.

## Builds on

- `08-use-autosave-field` — autosave field hooks used throughout edit pages
- `09-edit-lock-banner-takeover` — lock provider already wraps the shell

## References

- `apps/admin/src/hooks/useSetPageTitle.ts` — pattern to mirror
- `apps/admin/src/components/AppShell/TopBar/TopBar.tsx` — injection point
- `apps/admin/src/components/AppShell/TopBar/Breadcrumb/` — titleAdornment render point
- `apps/admin/src/routes/SchoolRoute/SchoolRoute.tsx` — provider mount point
