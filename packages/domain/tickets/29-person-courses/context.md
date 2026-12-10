# Domain 29 — Person course link type

## Parent
`tickets/69-teachers-page/context.md`

## Why
Admin and site both read the teacher ↔ course link and need one shared shape.

## End state
`PersonCourse` type (`id`, `schoolId`, `personId`, `courseId`) exported from `@edumarketing/domain`, and a pure helper `getCoursesOfPerson(personId, links, courses)` that returns the linked courses, sorted by course `sortOrder` then name. Field label for Review & publish: `courseId: "course"` in `FIELD_LABELS` if not present.

## Builds on
`packages/domain/src/` (`course_grades` types as the model). Needs backend 63.
