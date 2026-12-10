# Technical implementation

- `src/people/people.types.ts`: `export interface PersonCourse { id: string; schoolId: string; personId: string; courseId: string }`.
- `src/people/people.utils.ts`: `getCoursesOfPerson` (generic over a course type with `id`, `name`, `sortOrder`). Params type in `people.types.ts`.
- `src/draft/draft.constants.ts`: add `courseId: "course"` and `personId: "person"` if missing.
- Export from the package barrel.

```
pnpm --filter @edumarketing/domain typecheck
```
