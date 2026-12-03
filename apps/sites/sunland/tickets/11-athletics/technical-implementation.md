# Sunland site 11 — Technical implementation

## Services
`athletics` (teams, honours).

## Rules
- Honours grouped with `groupHonoursByYear`; teams ordered by `sortOrder`
- Coach name via `getTeamCoachName`
- `TeamBox`: photo revealed on hover and focus-within, always visible under `@media (hover: none)`; `id={getTeamAnchorId(team.id)}` with a scroll margin equal to the masthead height
- `useTeamHashTarget()` reads `location.hash` and passes `isTargeted` to the matching box, which uses the revealed state and calls `focus()` (`tabIndex={-1}`)

## As built
- The page head is "Sunland Stingers" until the school saves an athletics name; then the title, breadcrumb, menu and tab use that name. Without one the menu, breadcrumb and tab say "Athletics".
- The coach is the chosen staff member's name, else the name typed on the team (`getCoachName` in `TeamBox`): the public view has no person id for `getTeamCoachName`.
- `groupHonoursByYear` accepts the public rows (year label and sort order are all it reads).
- The join section has no photo: the design shows a named student whose consent is not confirmed.
- The join text is fixed copy, so it has no empty state.
- Section order follows the design: honours, teams, join.
