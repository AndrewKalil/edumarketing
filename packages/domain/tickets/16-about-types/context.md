# Domain ticket 16 — About types

## Parent

`tickets/46-about-redesign`

## Why

The admin board and the public About page read the same three tables. Shared camelCase types live in the domain package, as for admissions.

## End state

`packages/domain/src/about/` exports `Reason`, `HistoryItem` and `Principle` (camelCase mirrors of `about_reasons`, `history_items`, `principles`). Placeholder detection reuses `hasPlaceholderText` from `athletics`.

## Technical implementation

Files: `about.types.ts`, `index.ts`; re-export from `src/index.ts` (`export * from "./about";`).

```ts
export interface Reason {
  id: string;
  schoolId: string;
  title: string;
  bodyMd: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface HistoryItem {
  id: string;
  schoolId: string;
  // Free text on purpose: "2019", "[Year]".
  yearLabel: string;
  bodyMd: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Principle {
  id: string;
  schoolId: string;
  title: string;
  bodyMd: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}
```

Row types are `string` for the two required `body_md` columns to match the schema. The admin's normalisers (admin 25) still fall back to `""` when a blank draft row arrives, as the admissions normalisers do.

## QA

- [ ] `pnpm -r typecheck` passes
- [ ] The three types are importable from `@edumarketing/domain`
