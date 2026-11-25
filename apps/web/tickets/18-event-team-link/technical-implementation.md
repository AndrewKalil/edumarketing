# Web ticket 18 — Technical implementation

The web app has tickets only, so these are additions to the components those tickets define.

| Where | Change |
|---|---|
| `EventCard` (Calendar and Home) | Take `teamLink: EventTeamLink \| null` computed by the page with `getEventTeamLink(event, teams)`; render `<Link to={teamLink.path} aria-label={...}>Team info</Link>` when set |
| `TeamBox` (Athletics) | `id={getTeamAnchorId(team.id)}`, class with `scroll-mt-[var(--header-height)]` |
| `AthleticsTeams` section | `useTeamHashTarget()` hook: reads `location.hash`, finds the matching team id, passes `isTargeted` to its `TeamBox` |
| `TeamBox` | When `isTargeted`: use the revealed state and call `focus()` on mount (`tabIndex={-1}` on the box) |

- Copy constants: `TEAM_INFO_LINK_LABEL = "Team info"`, `teamInfoAriaLabel(name) = \`About the ${name} team\``.
- Use react-router-dom `Link` (never `react-router`). Hash links on the same route (`/athletics`) must scroll; set `scroll` handling in the router's scroll restoration for hash targets.
- Snapshot: both pages already load `events`; add `teams` for `/calendar` and `/` (domain 13 route map).
- No hex literals; link colour from theme tokens.
- No tests for now (project override).

## Commands

```bash
pnpm --filter web typecheck
npx eslint --fix <each edited file>
```
