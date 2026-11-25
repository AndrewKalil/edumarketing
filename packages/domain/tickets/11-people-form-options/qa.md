# QA — domain/11-people-form-options

- [ ] `pnpm -r typecheck` passes with zero errors; `pnpm -r lint` zero warnings
- [ ] `PERSON_DIVISION_LABELS.lower_school` is "Elementary"
- [ ] `getPersonRoleOptions("student", "female")` lists Head girl, Deputy head girl (or the table's wording), Prefect, and no staff role
- [ ] `getPersonRoleOptions("student", "male")` words the same roles as boy
- [ ] `getPersonRoleOptions("student", "unspecified")` uses the neutral wording ("Head prefect")
- [ ] `getPersonRoleOptions("staff", ...)` lists no leadership role
- [ ] `STAFF_ROLES` and `STUDENT_ROLES` together cover every `PersonRole` with no overlap
- [ ] `getDuplicatePrincipal` returns the first other non-archived principal and null when none
