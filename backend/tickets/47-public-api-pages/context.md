# Ticket 47 — Public API: About, Academics, Admissions, Athletics

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
The remaining pages need their lists exposed to anonymous visitors.

## What you will have at the end
Views `about_reasons`, `history_items`, `principles`, `course_levels`, `course_subjects`, `course_cells`, `timetable_schedules`, `timetable_slots`, `admission_steps`, `admission_dates`, `fees`, `required_documents`, `teams`, `honours`.

## What this builds on
Tickets 19, 46.

## Key concepts
**Children follow parents.** A cell or slot disappears when its parent is archived.

**Coach names.** A linked coach is exposed only when that person is staff, not archived and shown on site; otherwise the typed `coach_name` is used.
