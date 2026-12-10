# Technical implementation

- `services/personCourses/`: `person_courses.constants` (`PERSON_COURSES_TABLE`, query keys), `personCourses.ts` (`getPersonCourses(schoolId)`), types re-exported from domain, barrel, and root barrel entry.
- `hooks/usePersonCourses/`: overlay the live rows with the draft as `useCourseGrades` does.
- `PersonDialog/StaffFields/TeacherCourses/TeacherCourses.tsx` (own folder, hook in `TeacherCourses.hooks.ts`): options from the existing courses hook grouped by category; on change compute added and removed course ids against the current links and call the draft helpers (create op with `person_id`, `course_id`, `school_id`; delete op by link id). One rule: a link already deleted in my draft and picked again is restored by the helper, not duplicated.
- `StaffFields.tsx`: render `TeacherCourses` when `isTeacher`, before About. Copy in `PersonDialog.constants.ts`; update `bioHint`.
- Review & publish: row label for a link change reads "Course taught" with the course name (activity label map).

```
npx eslint --fix <each file>
pnpm --filter admin typecheck
```
