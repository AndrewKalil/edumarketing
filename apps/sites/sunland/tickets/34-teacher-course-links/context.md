# Site 34 — Teacher course links

## Parent
`tickets/69-teachers-page/context.md`

## Why
The Teachers page should show what each teacher teaches as links to the course pages, always matching Academics.

## End state
Each teacher card lists their courses as links to `/academics/courses/:slug` (course name from data). The bio, when present, sits above the list. A teacher with neither bio nor courses shows the name only. No course ever shows that is hidden or archived in the admin.

## Builds on
`apps/sites/sunland/src/pages/TeachersPage/` (ticket 33), `services` course functions, `AppRoute.CourseDetail`. Needs backend 63 and domain 29.
