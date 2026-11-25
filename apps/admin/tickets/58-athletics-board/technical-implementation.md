# Admin ticket 58 — Technical implementation

Paths are relative to `apps/admin/src`. Follow the global file-separation rules; named exports; barrel per folder.

## Services

| Folder | Files |
|---|---|
| `services/teams/` | `teams.ts`, `teams.types.ts`, `teams.constants.ts`, `index.ts` |
| `services/honours/` | `honours.ts`, `honours.types.ts`, `honours.constants.ts`, `index.ts` |

- `TEAMS_TABLE = "teams"`, `TEAMS_QUERY_KEYS = { all: ["content","teams"], list: (schoolId) => [...] }`, `TeamField` enum (snake_case: `Name = "name"`, `GroupsText = "groups_text"`, `CoachPersonId = "coach_person_id"`, `CoachName = "coach_name"`, `ImageMediaId = "image_media_id"`, `SortOrder = "sort_order"`). Same for honours (`YearLabel`, `Title`, `TeamId`, `SortOrder`).
- `getTeams(schoolId)` and `getHonours(schoolId)` use `executeQuery` ordered by `sort_order`.
- Types come from `@edumarketing/domain` (`Team`, `Honour`); service types file only adds query-specific shapes.
- Export both from `services/index.ts`. Add `teams` and `honours` to `hooks/useLiveRowNames/useLiveRowNames.ts`.

## Page folder `pages/AthleticsPage/`

| File / folder | Purpose |
|---|---|
| `AthleticsPage.tsx` | `BoardPage` with description; `useSetPageTitle("Athletics")`; title badge and topbar plus come from the hook |
| `AthleticsPage.constants.ts` | Copy strings, breakpoint, thumbnail ratio |
| `AthleticsPage.types.ts` | `TeamEntry`, `HonourEntry`, `TeamIssue` enum |
| `AthleticsPage.utils.ts` | `getTeamIssues(team)`, `getHonourIssues(honour)` |
| `hooks/useAthleticsPage.ts` | Queries, overlays, entries, handlers |
| `hooks/useAthleticsParams.ts` | `edit`, `focus` search params (`replace: true`) |
| `TeamsCard/` | List, archived section, empty state |
| `TeamsCard/TeamRow/`, `TeamIssueChips/`, `TeamThumbnail/`, `TeamsEmptyState/`, `ArchivedTeams/` | Subcomponents, one per folder |
| `HonoursCard/` | Groups, footer action, empty state |
| `HonoursCard/HonourYearGroup/`, `HonourRow/`, `HonoursEmptyState/` | Subcomponents |

## Data flow

`useAthleticsPage`:
1. `useQuery(getTeams)`, `useQuery(getHonours)` with `refetchOnWindowFocus: false`; module-level stable empty arrays as defaults (a fresh `[]` loops the topbar).
2. `useOverlayRows` (from `~providers`) for each table with `keyField: "id"`.
3. Normalise to entries, attach issues (`getTeamIssues`: no photo, no coach, placeholder text). Split active vs archived.
4. Honours: `groupHonoursByYear` on active overlay rows.
5. Handlers (`on[Action]Handler` + `useCallback`):
   - `onAddTeamHandler`: `createRow({ tableName: TEAMS_TABLE, initialValues: { schoolId, name: "", sortOrder: <last + 1> } })` then open `?edit=<id>`.
   - `onAddHonourHandler`: `createRow` in the newest year group (`yearLabel` = newest numeric label, else current year), focus its title input.
   - `onReorderTeamsHandler`: `useAutosaveList().reorder({ tableName, orderedIds, currentRows })`.
   - `onReorderHonoursHandler(yearLabel, orderedIds)`: reorders within the year; the full ordered id list for the table is rebuilt so `sort_order` stays globally consistent.
   - `onArchiveTeamHandler` / `onRestoreTeamHandler` / delete for a row created in this draft (`deleteRow`); same for honours.
- A team created with an empty name shows as "Untitled team" in the row until named. `name` is required before publish (validated by Review).
- Title badge built with `createElement` in a `useMemo` (stable identity).
- Topbar plus via the page: `useSetTopBarActions` with a `Tooltip`-wrapped `Button type="primary" icon={<Plus />}`.

## Inline honour fields

`HonourRow` binds `TextField` (`YearLabel`, `Title`) and an optional `SelectField` (`TeamId`, options from active teams) to the draft with `tableName`, `rowId`, `field`, `effectiveValue`, `inputId`. Year field width fixed (`w-24`), title fills.

## Styling

Tailwind with token classes only (`text-[color:var(--color-primary)]`, `border-[color:var(--color-line)]`). Ledger rail: `border-l-2 border-solid border-[color:var(--color-accent)] pl-4` on each year group; year heading `text-lg font-semibold tabular-nums text-[color:var(--color-primary)]`. Row hover as in People (`hover:bg-[color:var(--color-tint-2)] transition-colors duration-100 motion-reduce:transition-none`). No hex literals, no other animation.

## Routing

- Remove the Athletics entry from `SCHOOL_SCREEN_ROUTES` (`routes/AppRoutes/AppRoutes.constants.ts:11`).
- Add lazy route in `routes/AppRoutes/AppRoutes.tsx`: `<Route path={SchoolRoutePath.Athletics} element={<RequireScreen section={SectionKey.Athletics}><AthleticsPage /></RequireScreen>} />`.
- Export `AthleticsPage` from `pages/index.ts`. Nav entry already exists in `constants/navigation.ts`.

## Rules

- No tests for now (project override).
- Never talk to Supabase from components; everything through `~services`.

## Commands

```bash
pnpm --filter admin typecheck
npx eslint --fix <each edited file>
pnpm --filter admin dev
```
