# Sunland site 11 — Technical implementation

## Services
`athletics` (teams, honours).

## Rules
- Honours grouped with `groupHonoursByYear`; teams ordered by `sortOrder`
- Coach name via `getTeamCoachName`
- `TeamBox`: photo revealed on hover and focus-within, always visible under `@media (hover: none)`; `id={getTeamAnchorId(team.id)}` with a scroll margin equal to the masthead height
- `useTeamHashTarget()` reads `location.hash` and passes `isTargeted` to the matching box, which uses the revealed state and calls `focus()` (`tabIndex={-1}`)
