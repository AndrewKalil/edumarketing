# Domain ticket 12 — Technical implementation

Folder `packages/domain/src/athletics/` (module pattern, file separation):

| File | Content |
|---|---|
| `athletics.types.ts` | `Team`, `Honour`, `HonourYearGroup`, `TeamCoachPerson` |
| `athletics.constants.ts` | `PLACEHOLDER_PATTERN = /\[[^\]]*\]/` |
| `athletics.utils.ts` | `groupHonoursByYear`, `getTeamCoachName`, `hasPlaceholderText` |
| `index.ts` | `export *` from the three files |

## Types

```ts
export interface Team {
  id: string;
  schoolId: string;
  name: string;
  groupsText: string | null;
  coachPersonId: string | null;
  coachName: string | null;
  imageMediaId: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Honour {
  id: string;
  schoolId: string;
  yearLabel: string;
  title: string;
  teamId: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface HonourYearGroup<THonour extends Honour = Honour> {
  yearLabel: string;
  honours: THonour[];
}

export type TeamCoachPerson = Pick<Person, "id" | "fullName" | "honorific">;
```

## Functions

```ts
export const groupHonoursByYear = <THonour extends Honour>(honours: THonour[]): HonourYearGroup<THonour>[];
export const getTeamCoachName = (team: Pick<Team, "coachPersonId" | "coachName">, people: TeamCoachPerson[]): string | null;
export const hasPlaceholderText = (text: string | null | undefined): boolean;
```

- Group order: numeric `yearLabel` values descending, then non-numeric labels in alphabetical order. A placeholder label such as `[Year]` is non-numeric and sorts last.
- `getTeamCoachName` uses `getPersonDisplayName` from `packages/domain/src/people`.
- Add the exports to `packages/domain/src/index.ts`.

## Rules

- Pure TypeScript, no React. No tests for now (project override).

## Commands

```bash
pnpm --filter @edumarketing/domain typecheck
npx eslint --fix packages/domain/src/athletics
```
