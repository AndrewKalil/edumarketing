# Ticket 69 — Technical implementation

All paths under `apps/admin/src/`.

- `services/schoolProfile/` (reuse if one exists): get the school's profile row.
- `pages/SettingsPage/` with `SchoolYearCard/`; `SettingsPage` pattern, `CardSection`, `FormControlLabel`, label above input.
- Current year: `Select` over `getSchoolYears`, saved on confirm. Only one year may be current, so one atomic batch records `is_current = false` on the old year first, then `true` on the new one. Check that publish applies them in that order.
- Admissions year: `Input`, `useAutosaveField`, saved on blur; empty saves `null`.
- Route: lazy `SettingsPage` on `SchoolRoutePath.Settings` with `Capability.ManageSettings`; remove the placeholder.

Commit: `feat - add settings school year card (69-settings-school-year)`
