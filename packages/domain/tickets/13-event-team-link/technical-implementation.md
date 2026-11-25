# Domain ticket 13 — Technical implementation

Extend `packages/domain/src/athletics/` (module pattern, file separation).

| File | Change |
|---|---|
| `athletics.constants.ts` | `TEAM_ANCHOR_PREFIX = "team-"`, `ATHLETICS_PATH = "/athletics"` |
| `athletics.types.ts` | `EventTeamLink { teamName: string; path: string }`, `EventTeamSource { category: EventCategory; teamId: string \| null }` |
| `athletics.utils.ts` | `getTeamAnchorId`, `getEventTeamLink` |
| `calendar/calendar.types.ts` | add `teamId: string \| null` to the event type |
| `public snapshot route map` | `"/calendar": ["terms","events","teams"]`, `"/": [..., "teams"]` |

```ts
export const getTeamAnchorId = (teamId: string): string => `${TEAM_ANCHOR_PREFIX}${teamId}`;

export const getEventTeamLink = (
  event: EventTeamSource,
  teams: Pick<Team, "id" | "name" | "archivedAt">[],
): EventTeamLink | null => {
  if (event.category !== EventCategory.Athletics || event.teamId === null) return null;
  const team = teams.find((candidate) => candidate.id === event.teamId);
  if (!team || team.archivedAt !== null) return null;
  return { teamName: team.name, path: `${ATHLETICS_PATH}#${getTeamAnchorId(team.id)}` };
};
```

- Add the exports to the module barrel; update any event row normaliser to default `teamId` to `null`.
- Pure TypeScript. No tests for now (project override).

## Commands

```bash
pnpm --filter @edumarketing/domain typecheck
npx eslint --fix packages/domain/src
```
