# Technical implementation

## `services/schoolProfile/`
- `SchoolProfileField`: add `Phone = "phone"`, `Email = "email"`, `OfficeHours = "office_hours"`, `Address = "address"`.
- `getSchoolProfile`: select `school_id, admissions_year_label, phone, email, office_hours, address`.

## `hooks/useSchoolDetails/` (shared, also used by tickets 73 and 74)
Moves the profile query and `useOverlayRows` call out of `useSchoolYearSettings`.
```typescript
// The school's profile as I see it: the live row plus my draft.
export const useSchoolDetails = (): { schoolId: string; profile: SchoolProfile | null; details: SchoolDetails; isLoading: boolean };
```
`useSchoolYearSettings` uses it.

## `pages/SettingsPage/ContactDetailsCard/`
`CardSection` titled "Contact details", description "Shown on the website. List rows can link to these, so a change here updates them too."
`TextField` for Phone, Email and Office hours, `TextAreaField` (2 rows) for Address. `tableName={SCHOOL_PROFILES_TABLE}`, `rowId={schoolId}`. Copy in `.constants.ts`; placeholders are generic ("242-000-0000" style is not allowed; use "Phone number", "office@yourschool.org", "Monday to Friday, ...", "Street, town").
No format validation: values may be `[placeholders]`.

Rendered in `SettingsPage` above `SchoolYearCard`.

## `apps/admin/tickets/27-settings-brand/context.md`
Add a note: phone, email, office hours and address moved to ticket 72.

## Checks
`pnpm --filter admin typecheck`; `npx eslint --fix` on touched files.
