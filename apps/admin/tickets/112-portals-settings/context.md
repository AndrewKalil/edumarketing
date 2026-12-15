# 112 — Portals on Settings (admin)

## Parent
`tickets/79-portal-links`

## End state
- Settings has a new section **Portals** (menu icon: external link), after Athletics. Route `/settings/portals`.
- One card, **Portals**. Description: "Links to your school's online portals. They show in the top bar of the website."
- Two text fields, label on top, autosave on blur: **Parent portal address** (placeholder `https://`) and **Teacher portal address** (placeholder `https://`). Help line under each: "Leave empty to hide the link."
- An address that does not start with `http://` or `https://` is rejected with a clear message and is not saved.
- Read-only for people who cannot edit settings; sentence case; no hex values; no Save button.

## Builds on
`apps/admin/tickets/111-settings-sections`, `97-athletics-settings-card`, backend 69, domain 32.

## References
`pages/SettingsPage/ContactDetailsCard/`, `SettingsAthleticsSection/`, `components/fields/TextField/`, `hooks/useSchoolDetails/`.
