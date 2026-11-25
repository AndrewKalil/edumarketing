# Admin ticket 60 — Technical implementation

Paths relative to `apps/admin/src/`.

## Services and domain

- `services/events/events.constants.ts`: add `TeamId = "team_id"` to `EventField`.
- `services/events/events.types.ts`: add `teamId: string | null` to the event type (from `@edumarketing/domain` once ticket 13 lands).
- The event normaliser on the edit page defaults `teamId` to `null`.

## A shared team-options hook

`hooks/useTeamOptions/` (shared, because Athletics and Events both need teams):

| File | Purpose |
|---|---|
| `useTeamOptions.ts` | `useQuery(getTeams)` + `useOverlayRows` → active teams sorted by `sortOrder` → `{ options, teams, isLoading }` |
| `useTeamOptions.types.ts` | `TeamOption { value: string; label: string }` |
| `index.ts` | barrel; also export from `hooks/index.ts` |

Stable module-level empty arrays as defaults (a fresh `[]` loops memos).

## Event card

`pages/EventEditPage/EventCard/`:

| File | Change |
|---|---|
| `EventCard.tsx` | After the Category control, render `<EventTeamField event={event} />` when `category === EventCategory.Athletics` |
| `EventCard.constants.ts` | Copy: `teamLabel: "Team"`, `noTeam: "No team"`, `archivedTeamWarning`, `noTeamsYet: "No teams yet"`, `addTeam: "Add a team"` |
| `EventCategoryField/` | Replaces the plain `SelectField` for Category: on change calls `commitAll` with `category` and, when leaving Athletics with a team set, `team_id: null`, in one batch |
| `EventTeamField/` | The Team select (`FormControlLabel` + `Select`), autosaved with `useAutosaveField` (`AutosaveMode.Change`, field `EventField.TeamId`) |

`EventCategoryField` uses `useAutosaveList().commitAll` with `AutosaveFieldChange` entries (`value` and `effectiveValue` for both fields) so unchanged values are not sent.

## Archived or missing team

`EventTeamField` compares `event.teamId` with the options list (which holds active teams only). When the id is set but absent, show the warning line and add a disabled option labelled with the id's team name if it is available from the overlay (archived), else "Unavailable team".

## Rules

- No Save button; autosave only. Handlers `on[Action]Handler` with `useCallback`; no logic in JSX.
- No hex literals; sentence case.
- No tests for now (project override).

## Commands

```bash
pnpm --filter admin typecheck
npx eslint --fix <each edited file>
```
