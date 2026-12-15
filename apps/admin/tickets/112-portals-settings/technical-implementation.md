# Technical implementation (paths under `apps/admin/src/`)

- `constants/routes.ts`: add `Portals = "portals"` to `SettingsSection`.
- `services/schoolProfile/schoolProfile.constants.ts`: add `ParentPortalUrl = "parent_portal_url"` and `TeacherPortalUrl = "teacher_portal_url"` to `SchoolProfileField`; `schoolProfile.ts`: add both to the `select` list.
- `hooks/useSchoolDetails/useSchoolDetails.ts`: also return `portals = { parentPortalUrl, teacherPortalUrl }` from the overlaid profile (`?? null`), memoized.
- `pages/SettingsPage/PortalsCard/` (new: `PortalsCard.tsx`, `.constants.ts` for copy, `.types.ts`, `index.ts`): `CardSection` with two `TextField`s (`tableName={SCHOOL_PROFILES_TABLE}`, `rowId={schoolId}`).
- `pages/SettingsPage/SettingsPortalsSection/` (new, mirrors `SettingsAthleticsSection`) and the lazy route in `routes/AppRoutes/AppRoutes.tsx`; export from `pages/SettingsPage/index.ts`.
- `SettingsPage.constants.ts`: add `{ section: SettingsSection.Portals, label: "Portals", icon: ExternalLink }` after Athletics.
- Address check: if `TextField` has no validate hook, add an optional `validate` prop (returns an error string) and use a shared `isHttpUrl` util in `utils/`; the DB check stays the source of truth.
- `docs/training/staff-guide.md`: one line under Settings.

```
pnpm --filter admin typecheck
npx eslint --fix <each changed file>
```
