# Admin 99 — Teacher courses field

## Parent
`tickets/69-teachers-page/context.md`

## Why
Staff pick the courses a teacher teaches instead of typing them in the bio. The courses stay correct when Academics changes.

## End state
In the person dialog, for Teacher and Lead teacher, a **Courses taught** multi-select above About (`apps/admin/tickets/98-teacher-bio-field`). Options are the school's courses as I see them (live plus draft, not archived), grouped by category. Picking adds a link, removing deletes it. Each change autosaves into the draft (create or delete of a `person_courses` row). A course renamed or archived in Academics shows its current name or leaves the list with no edit here. About helper text no longer asks for subjects: "A short bio. The courses above are listed beside it."

## Builds on
`apps/admin/src/hooks/useCourseGrades/` (overlay pattern), `apps/admin/src/hooks/` courses hook, `apps/admin/src/services/courseGrades/`, `PersonDialog/StaffFields/`, shared-components `Select` (multiple). Needs backend 63 and domain 29.
