# Ticket 05 — People labels

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
Roles are stored neutrally (`head_prefect`, `senior_master`) and worded by gender ("Head girl", "Senior mistress"), with a manual override. The wording rule lives here so the public site, the admin list and the preview all say the same thing, and so a school that wants different words changes one table.

## What you will have at the end
- `getPersonTitle(person)` returning the display title
- `getPersonDisplayName(person)` ("Mrs. Rolle") handling missing honorific
- `PERSON_TITLE_TABLE` constant (role × gender → label)
- A label preview helper for the admin's gender field

## What this builds on
Tickets 00, 01.

## Key concepts
**Override wins.** `displayTitle` (e.g. "Lead teacher, Grades 4 to 6") replaces the derived label whenever it is non-empty.

**Never guess gender.** `unspecified` yields the neutral wording from the table ("Senior teacher", "Head prefect"); no pronouns appear in any generated text.

**Table, not conditionals.** A typed record keyed by `PersonRole` with `{ female, male, unspecified }` entries; adding a role is a compile error until its row exists (exhaustiveness via `Record<PersonRole, TitleSet>`).

## Affected files
`packages/domain/src/people/{people.ts,people.types.ts,people.constants.ts,people.test.ts,index.ts}`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.9 (the table), `docs/02_DECISIONS.md` D12
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11, §6.7
- Backend `10-people-athletics`
