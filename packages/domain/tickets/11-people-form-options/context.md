# Domain ticket 11 — People form options

## Parent

`tickets/41-people-redesign`

## Why

The People modal needs option lists that mirror the database checks (staff cannot hold leadership roles; students can only hold them) and the wording for divisions and genders. They belong in `packages/domain` next to `05-people-labels` so the admin and any future surface say the same thing.

## End state

- `PERSON_DIVISION_LABELS`: `whole_school` "Whole school", `high_school` "High school", `lower_school` "Elementary".
- `PERSON_GENDER_LABELS`: `female` "Female", `male` "Male", `unspecified` "Prefer not to say".
- `getPersonRoleOptions(category, gender)` returns `{ value, label }[]`: staff roles for `staff`, the leadership roles for `student`; each label comes from the existing title table (`PERSON_TITLE_TABLE`), so "Head girl" / "Head boy" / "Head prefect" follow gender.
- `PERSON_HONORIFICS`: Ms., Mrs., Mr., Dr., Rev., Pastor.
- `getDuplicatePrincipal(people, personId)` returns the other person holding `principal` (first by sort order), or null.

## Builds on

- `packages/domain/tickets/05-people-labels`
- `packages/domain/tickets/01-domain-types`

## References

- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11 (edge cases)
- `backend/tickets/10-people-athletics` (role / category constraints)
