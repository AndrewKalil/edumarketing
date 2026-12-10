# Technical implementation

- `apps/admin/src/services/people/people.constants.ts`: add `BioMd = "bio_md"` to `PersonField`.
- `people.types.ts`: `bioMd: string | null` on `Person`. `getPeople` already selects `*`.
- `PeoplePage.constants.ts`: `TEACHER_ROLES = [PersonRole.Teacher, PersonRole.LeadTeacher]`.
- `PersonDialog/StaffFields/StaffFields.tsx`: when the role is in `TEACHER_ROLES`, render `<MarkdownField name={PersonField.BioMd} label="About" .../>` (the same props the Uniform group rules field uses, `pages/UniformsPage/UniformGroupCard/UniformGroupRules/`). Helper text: "A short bio and the subjects this teacher teaches. Shown on the Teachers page."
- Add the field label for Review & publish next to the other people labels (admin activity/draft label map).

```
npx eslint --fix <each file>
pnpm --filter admin typecheck
```
