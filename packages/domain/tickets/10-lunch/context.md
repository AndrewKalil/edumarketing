# Ticket 10 — Lunch

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
The admin Lunch screen (admin 18) and, later, the public Resources page need the same lunch rules: what a day's status is, which dates a repeat will create, what the item kinds are called. Without this the admin would invent its own. Also gives the SQL repeat limit (backend 09) a mirrored constant.

## What you will have at the end
- `LunchItemKind` enum (parity-checked against the DB enum `lunch_item_kind`) and `LUNCH_ITEM_KIND_LABELS`
- Types `LunchWeek`, `LunchDay`, `LunchItem` (camelCase, matching the service shape)
- `LUNCH_WEEKDAYS` (1–5) and `LUNCH_REPEAT_MAX_WEEKS` (26, mirrors SQL)
- `getLunchDayDate(weekStart, weekday)`, `getLunchDayStatus(day, itemCount)` and `getRepeatTargetMondays(sourceMonday, until)`

## What this builds on
Tickets 01, 04 (dates); backend 09.

## Key concepts
**A day has three states.** `Served` (has items), `NoLunch` (`isNoLunch`), `ToBeConfirmed` (neither). The website shows "Menu to be confirmed" for the last; the admin shows the same hint on the board.

**Repeat targets are plain dates.** `getRepeatTargetMondays` returns the Mondays after the source week up to the Monday of the `until` week, inclusive, as `YYYY-MM-DD` strings. It is used by the repeat modal's preview and mirrors the SQL loop; it throws if the count exceeds `LUNCH_REPEAT_MAX_WEEKS`.

## Affected files
`packages/domain/src/lunch/*` (`lunch.ts`, `lunch.types.ts`, `lunch.constants.ts`, `lunch.utils.ts`, `index.ts`), `packages/domain/src/enums/*`, barrel export

## Reuse
`getMondayOfWeek`, `calendarDateToString`, `toCalendarDate`, `calendarDateToEpochDay` / `epochDayToCalendarDate`, `DAYS_PER_WEEK`, `WEEKDAY_NAMES_LONG` / `WEEKDAY_NAMES_SHORT` from `packages/domain/src/dates/`.

## References
- `backend/tickets/09-lunch/context.md`
- `docs/schema.md` §2.7

## Note
Tests are paused project-wide, so no parity or date test files are written yet.

## As built
`packages/domain/src/lunch/` has `lunch.ts` (the three helpers), `lunch.types.ts`, `lunch.constants.ts` (`LUNCH_WEEKDAYS`, `LUNCH_ITEM_KIND_LABELS`, `LunchDayStatus`) and `index.ts`. `LunchItemKind` is in `enums/enums.ts` with a parity check against the DB enum. `LUNCH_REPEAT_MAX_WEEKS` is in `draft/draft.constants.ts` (the home of constants mirrored in SQL) and in the contract file, so the existing check script covers it. No separate `lunch.utils.ts` was needed.
