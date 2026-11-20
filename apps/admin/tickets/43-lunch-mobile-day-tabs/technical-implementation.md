# Technical implementation — 43-lunch-mobile-day-tabs

## 1. Breakpoint
`useLunchPage` already derives `isMobile` from `Grid.useBreakpoint()`. Confirm which breakpoint it uses; the ticket needs "below `sm`" (`!screens.sm`). If `isMobile` means something else (the drawer uses it for full width), add a separate `isCompact = !screens.sm` and pass that.

## 2. `LunchDayTabs/` (new sibling folder)
Props: `columns: LunchDayColumn[]`, `selectedWeekday: number`, `onSelect(weekday)`.
- A `role="tablist"` row of five buttons (`role="tab"`, `aria-selected`), each `flex-1`, showing weekday short name and date number, plus a 6 px dot using `--color-primary` when `items.length > 0 || day?.isNoLunch`.
- Selected: `border-b-2 border-[color:var(--color-primary)]`. Today: bold date number. No hex literals.
- Arrow keys move between tabs.
- Pure helpers in `LunchDayTabs.utils.ts`: `getDefaultWeekday(columns)` (today's weekday if a column `isToday`, else the first).

## 3. `LunchBoard.tsx`
New props `isCompact`, `selectedWeekday`, `onSelectWeekday`. When `isCompact`: render `LunchDayTabs` then only the selected column's `LunchDay` in a single column. Otherwise unchanged grid.
State: `selectedWeekday` lives in `useLunchPage`, initial `getDefaultWeekday(columns)`, reset in `goToMonday`.

## 4. Compact card
`LunchItemCard.tsx` gets `isCompact`. Compact markup: `flex flex-row items-center gap-3 p-2`, photo `h-[72px] w-[72px] shrink-0 rounded-md object-cover` (or the "Add photo" placeholder at the same size), text column with `line-clamp-2` name and the meta line. Pass `isCompact` down LunchBoard, LunchDay, LunchItemList, LunchItemCard. Hide the hover trash when compact.
If this makes `LunchItemCard.tsx` hold two layouts, extract `LunchItemCardCompact/` as a sibling folder (one component per file).

## 5. Topbar (`LunchTopBarActions.tsx`)
- `isCompact` prop: Today renders as `Button` with `CalendarCheck` and `aria-label={LUNCH_PAGE_COPY.today}` instead of text.
- Container `flex min-w-0 items-center gap-1` below `sm` so nothing is clipped at 360 px.

## Commands
`pnpm --filter admin typecheck`, `npx eslint --fix <changed files>`, `pnpm -r lint`.
