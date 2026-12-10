# Technical implementation (paths under `apps/admin/src/`)

- `services/schoolProfile/schoolProfile.constants.ts`: add `ShowAthleticsRequirements = "show_athletics_requirements"` and `AthleticsRequirementsMd = "athletics_requirements_md"` to `SchoolProfileField`.
- `services/schoolProfile/schoolProfile.ts`: add both columns to the `select` list.
- `hooks/useSchoolDetails/useSchoolDetails.ts`: also return `athletics = { showRequirements, requirementsMd }` from the overlaid profile (`profile?.showAthleticsRequirements ?? false`, `profile?.athleticsRequirementsMd ?? null`), memoized.
- `pages/SettingsPage/AthleticsCard/` (new folder: `AthleticsCard.tsx`, `.constants.ts`, `.types.ts`, `index.ts`): `CardSection` with `SwitchField` (label "Show requirements") and, when `athletics.showRequirements`, `MarkdownField` (label "Requirements", rows 8, placeholder "Who can join, the grade or average needed, tryouts, forms."). Both use `tableName={SCHOOL_PROFILES_TABLE}`, `rowId={schoolId}`.
- `pages/SettingsPage/SettingsPage.tsx`: render `<AthleticsCard schoolId={schoolId} athletics={athletics} />` after `ContactDetailsCard`; destructure `athletics` from `useSchoolDetails()`.
- `docs/training/staff-guide.md`: one line under Settings.

```
pnpm --filter admin typecheck
npx eslint --fix <each changed file>
```
