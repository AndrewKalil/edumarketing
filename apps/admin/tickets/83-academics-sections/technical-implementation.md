# Technical implementation

## Routes
`apps/admin/src/constants/routes.ts`: add
```ts
export enum AcademicsSection {
  Divisions = "divisions",
  Grades = "grades",
  Courses = "courses",
  People = "people",
  SchoolDay = "school-day",
}
// Nested under SchoolRoutePath.Academics
export const ACADEMICS_COURSE_PATH = "courses/:courseId";
```
`apps/admin/src/routes/AppRoutes/AppRoutes.tsx`:
- `SchoolRoutePath.Academics` renders `AcademicsLayout` gated by a new `RequireAnyScreen` (or `RequireScreen` with a list) for `Academics` or `People`.
- Children: index → `<Navigate to={AcademicsSection.Divisions} replace />`; `divisions`, `grades`, `courses`, `courses/:courseId`, `school-day` each in `RequireScreen section={SectionKey.Academics}`; `people` in `RequireScreen section={SectionKey.People}`.
- `SchoolRoutePath.People` → `<Navigate to="../academics/people" replace />` (keep query string).
- Sidebar People item points at `academics/people`; active state for both People and Academics items when on `/academics/people` stays as today for People only (People item active, Academics not).

## Layout: `apps/admin/src/pages/AcademicsPage/`
Restructure the folder:
```
AcademicsPage/
  AcademicsLayout/            # menu + <Outlet />
    AcademicsLayout.tsx
    AcademicsLayout.constants.ts   # menu items: section, label, lucide icon, SectionKey
    AcademicsLayout.hooks.ts       # visible items from usePermissions, active from location
    AcademicsLayout.module.scss
    index.ts
  SectionMenu/                # desktop menu (nav, aria-current)
  SectionSheet/               # mobile bottom sheet (antd Drawer placement="bottom")
  SchoolDaySection/           # renders the existing TimetableSchedules + its data hook
  DivisionsSection/ GradesSection/ CoursesSection/   # placeholders, replaced by 84-86
  TimetableSchedules/ TimetableCard/   # unchanged, moved under SchoolDaySection if only used there
  hooks/                      # split useAcademicsPage: timetable data stays, grid data goes
  index.ts
```
- Desktop: CSS grid `minmax(0,1fr) 220px`, gap 24, menu sticky at `top: calc(var(--topbar-height) + 8px)`.
- Menu items: 40px tall, `rounded-full`, icon 18 + label 14/500; active: `var(--color-tint-1)` background, `var(--color-primary-deep)` text, 600. Icons (lucide): `Network`, `GraduationCap`, `BookOpen`, `Users`, `Clock`.
- Below the AppShell mobile breakpoint (`useIsMobile` / existing shell breakpoint), hide the menu; push a breadcrumb leaf button via `useSetPageTitle` plus a new optional `onTitleClick` (or a `TitleMenu` slot) in TopBar that opens `SectionSheet`. Sheet items 56px, same active style.
- Each section calls `useSetPageTitle(<section label>)`; the breadcrumb shows "Academics › <section>" (TopBar already renders the parent; add the "Academics" crumb as a link if TopBar supports a parent crumb, otherwise add that support in TopBar).
- No hex values; tokens only.

Delete: `CourseGrid/`, `AcademicsInfoStrip/`, `AcademicsBadges/`, grid parts of `hooks/`, grid entries in `AcademicsPage.constants.ts`, and `apps/admin/src/services/academics` functions for levels, subjects and cells (keep timetable ones).

## People under Academics
- `PeoplePage` renders inside the layout's outlet; remove its own outer `BoardPage` max-width if it double-pads (check visually).
- `apps/admin/src/services/people/people.types.ts`: add `divisionId: string | null`. Keep `division` until backend 53.
- New service `apps/admin/src/services/divisions/` (`divisions.ts`, `.types.ts`, `.constants.ts`, `index.ts`) with `getDivisions(schoolId)` reading the draft-merged rows the same way people are read (follow `services/people`). 84 extends it.
- `PersonDialog/StaffFields` and `StudentFields`: add a `Division` select (shared-components `Select`) under the title field, options from `buildDivisionTree` flattened with indentation ("— Junior high school"). Autosaves `division_id` through `useAutosaveField`. Remove the old enum select.
- `PersonDialog`: under the fields, if the person leads divisions, show muted text "Leads High school" / "Leads 3 divisions" with a link to `academics/divisions`.
- `PersonRow`: meta line becomes "<title>, <division name>"; add the leads link when they lead any division.
- `PeopleFilters`: add a Division filter (select, "All divisions" default) next to the Staff/Students segmented control.
- Update `PeoplePage.utils.ts` / `usePeoplePage.ts` grouping that used the enum to use `divisionId`.

## Copy
Add to `AcademicsLayout.constants.ts`: section labels "Divisions", "Grades", "Courses", "People", "School day"; sheet title for screen readers "Academics sections".

## Checks
`pnpm --filter admin typecheck`, `npx eslint --fix` on changed files, check every new screen at 390px.
