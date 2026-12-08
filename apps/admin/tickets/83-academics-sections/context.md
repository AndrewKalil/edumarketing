# Admin 83 — Academics sections and section menu

## Parent
`tickets/60-academics-structure/context.md`

## Why
Academics becomes five sections (Divisions, Grades, Courses, People, School day). Staff need to move between them without leaving Academics, on desktop and on a phone.

## End state
- `/academics` has nested routes: `divisions` (default), `grades`, `courses`, `courses/:courseId`, `people`, `school-day`.
- A section menu sits on the right of the content on desktop (rounded items, active one tinted). Below the shell's mobile breakpoint the menu is hidden; the breadcrumb leaf in the top bar becomes a button that opens the menu as a bottom sheet.
- **School day**: the existing `TimetableSchedules` moves here unchanged.
- **People**: the existing `PeoplePage` renders at `/academics/people`. The old `/people` route redirects there, and the sidebar's People item stays as a shortcut to it.
- The person dialog gains a **Division** field (select from the division tree). A person who leads divisions sees "Leads High school" (or "Leads 3 divisions") linking to Divisions; leadership is not edited in the person dialog.
- People rows show "<title>, <division>" and a "Leads …" link.
- The course grid (`CourseGrid`, `AcademicsInfoStrip`, `AcademicsBadges`) is removed from the page. Its code is deleted in this ticket; the tables go in backend 53.
- Divisions, Grades and Courses render placeholders until tickets 84 to 86 land.

## Permissions
People keeps its own section permission (`SectionKey.People`). The Academics layout is reachable with either permission; each tab route keeps its own `RequireScreen`, and the menu only lists tabs the user can open.

## Builds on
- `apps/admin/src/pages/AcademicsPage/`, `apps/admin/src/pages/PeoplePage/`
- `apps/admin/src/routes/AppRoutes/AppRoutes.tsx`, `apps/admin/src/constants/routes.ts`
- `apps/admin/src/components/AppShell/` (TopBar, MobileDrawer), `pagePatterns/BoardPage`
- `backend/tickets/52-academics-structure` (`people.division_id`), `packages/domain/tickets/23-academics-structure`

## References
- Canvas boards "Admin · Divisions" (menu), "Admin · People", "Admin · Phone, section menu open", "Component · Academics menu": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
