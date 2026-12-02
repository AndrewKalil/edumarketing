# Ticket 17 — Technical implementation

- `permissions/permissions.constants.ts`: remove the `SectionKey.Pages` entry from `NAVIGATION_ITEMS`. Comment the enum value: no screen; used by the `school_years` policies.
- School profile type: add `admissionsYearLabel: string | null` (create `SchoolProfile` beside the other domain types if it does not exist).
- Fix any type that required every `SectionKey` to have a navigation item.
