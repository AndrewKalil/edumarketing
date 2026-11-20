# Ticket 10 — Technical implementation

## `lunch.types.ts`
```ts
export enum LunchItemKind { Main = "main", Side = "side", Drink = "drink", Dessert = "dessert", Snack = "snack" }
export enum LunchDayStatus { Served = "served", NoLunch = "no-lunch", ToBeConfirmed = "to-be-confirmed" }

export interface LunchWeek { id: string; schoolId: string; weekStart: string; title: string | null; notesMd: string | null; copiedFromWeekId: string | null }
export interface LunchDay { id: string; weekId: string; weekday: number; isNoLunch: boolean; note: string | null }
export interface LunchItem {
  id: string; dayId: string; name: string; description: string | null; kind: LunchItemKind;
  isSpecial: boolean; price: number | null; dietaryTags: string[]; imageMediaId: string | null; sortOrder: number;
}
export interface GetRepeatTargetMondaysOptions { sourceMonday: string; until: string }
```

## `lunch.constants.ts`
```ts
export const LUNCH_WEEKDAYS = [1, 2, 3, 4, 5] as const;
export const LUNCH_REPEAT_MAX_WEEKS = 26; // mirrors backend 09 repeat_lunch_week_to_draft
export const LUNCH_ITEM_KIND_LABELS: Record<LunchItemKind, string> = {
  [LunchItemKind.Main]: "Main", [LunchItemKind.Side]: "Side", [LunchItemKind.Drink]: "Drink",
  [LunchItemKind.Dessert]: "Dessert", [LunchItemKind.Snack]: "Snack",
};
```

## `lunch.utils.ts`
- `getLunchDayDate(weekStart: string, weekday: number): string` — `weekStart` + `weekday - 1` days, `YYYY-MM-DD`, via the dates helpers (no `Date` math in local time).
- `getLunchDayStatus(day: Pick<LunchDay, "isNoLunch">, itemCount: number): LunchDayStatus` — `NoLunch` wins, then `Served` when `itemCount > 0`, else `ToBeConfirmed`.
- `getRepeatTargetMondays(options: GetRepeatTargetMondaysOptions): string[]` — Mondays `sourceMonday + 7, +14, ...` while `<=` the Monday of `until`'s week; empty when `until` is not after the source week; throws when the list would exceed `LUNCH_REPEAT_MAX_WEEKS`.

Types for util parameters live in `lunch.types.ts` (file-separation rule); the enum, the constants and a parity check against `Database["public"]["Enums"]["lunch_item_kind"]` follow the existing pattern in `packages/domain/src/enums/`.

Barrel: `export * from "./lunch"` etc. in `lunch/index.ts`, and `export * from "./lunch"` in the package root.
