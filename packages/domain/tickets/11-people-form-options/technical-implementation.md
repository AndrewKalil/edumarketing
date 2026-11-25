# Domain ticket 11 — Technical implementation

## Files (`packages/domain/src/people/`, same module as ticket 05)

| File | Content |
|---|---|
| `people.constants.ts` | `PERSON_DIVISION_LABELS: Record<PersonDivision, string>`, `PERSON_GENDER_LABELS: Record<PersonGender, string>`, `PERSON_HONORIFICS: readonly string[]`, `STAFF_ROLES`, `STUDENT_ROLES` as typed arrays of `PersonRole` |
| `people.types.ts` | `PersonOption { value: string; label: string }`, `PersonLike` pick used by the helpers |
| `people.utils.ts` (or inside `people.ts` if the module has no utils file yet) | `getPersonRoleOptions(category, gender)`, `getDuplicatePrincipal(people, personId)` |
| `index.ts` | re-export |

## Rules

- `Record<PersonDivision, string>` and `Record<PersonGender, string>` so a new enum value is a compile error.
- `STAFF_ROLES` = `principal, vice_principal, senior_master, lead_teacher, teacher, coach, office, other`. `STUDENT_ROLES` = `head_prefect, deputy_head_prefect, prefect`. A constants check asserts the two lists together equal every `PersonRole` and share no value (mirrors the database check).
- Labels come from `getPersonTitle({ role, gender, displayTitle: null })`, never duplicated strings.
- `getDuplicatePrincipal` ignores archived people and `personId` itself; it returns the first match in `sortOrder`.
- Warning text lives in the admin copy constants, not here ("{name} is already the principal. The home page shows the first principal in the list.").
- Tests are paused project-wide: no test files.

## Commands

`pnpm --filter @edumarketing/domain typecheck` (or `pnpm -r typecheck`) and `npx eslint --fix` on each changed file.
