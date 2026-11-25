# Domain ticket 12 — Athletics helpers

## Parent

`tickets/42-athletics-redesign`

## Why

Both apps need the same team and honour shapes and the same rules: honours group by year newest first, a coach shows as a staff person's name or a typed name, and text in `[square brackets]` is a placeholder the school must confirm. The admin page and the public site must not disagree.

## End state

- `Team` and `Honour` types in camelCase.
- `groupHonoursByYear(honours)`: groups by `yearLabel`, newest first (numeric labels by number, then other labels alphabetically after them), rows inside a group by `sortOrder`.
- `getTeamCoachName(team, people)`: staff display name when `coachPersonId` is set, else `coachName`, else `null`.
- `hasPlaceholderText(text)`: true when the text contains `[...]`.
- Exported from the package barrel.

## Builds on

- `packages/domain/tickets/05-people-labels` (`getPersonDisplayName`)

## References

- `sunland-website-project/content/content-model.ts:219`
- `apps/web/tickets/08-athletics` (public grouping)
- `CLAUDE.md` → "Never invent facts"
