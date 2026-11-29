# Ticket 24 — Academics

## Parent
`tickets/45-academics-redesign`

> Rewritten. The earlier plan (also under `tickets/08-admin-content-screens`) is superseded by the parent ticket and the mockup artifact.

## Why this ticket exists
Wire the Academics page: services over the four tables, the page that composes the Courses card (admin 63) and the School day card (admin 64), the info strip, topbar tags, and the route.

## What you will have at the end
A working Academics screen at the existing Academics route, replacing the placeholder, matching the mockup: page description, an info strip linking to Page text ("The intro, the elementary and high school sections and the notes under each table are edited in Page text." plus "Text in [square brackets] shows as a placeholder on the website."), the Courses card full width, and School day below it (max width 760px).

Update after review: School day is one card per schedule (elementary and high school), two per row on desktop, stacked on tablet and phone (see admin 64). The page also loads `timetable_schedules`, and the topbar times count sums all schedules.

## What this builds on
Admin 08–10, 61, 63, 64; domain 15; backend 13, 42.

## Affected files
`src/pages/AcademicsPage/*`, `src/services/academics/*`, `src/routes/AppRoutes/AppRoutes.tsx`

## References
- Mockup: https://claude.ai/artifact/VsqkErJXtP5Sqp55AA8qRZ
- `apps/admin/tickets/23-admissions` (page precedent)
