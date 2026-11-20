# Technical implementation — 40-lunch-board-chrome

## 1. Breadcrumb title
`LunchPage.hooks.ts` (`useLunchPage`): after `monday` is known, `useSetPageTitle(formatWeekLabel(monday));`. Import from `~hooks`. Call it before the `isLoading` early return in `LunchPage.tsx` is reached (hooks run in `useLunchPage`, so this is already true).

## 2. Topbar
`LunchTopBarActions.tsx`:
- Delete the `weekLabel` `<span>`; remove `weekLabel` from `LunchTopBarActionsProps` and from the `topBarActions` element built in `useLunchPage`.
- Replace the inline `DatePicker` with an icon `Button` (`CalendarDays`, `Tooltip` = `LUNCH_PAGE_COPY.weekPicker`) that opens the picker popup.
  - First check whether `DatePicker` from `@kalortech/shared-components` forwards `open` / `onOpenChange` to antd. If it does: keep local `isPickerOpen` state, render the picker with `open={isPickerOpen}` and zero-width `className`, anchored beside the button.
  - If it does not, render antd `DatePicker` directly here with `variant="borderless"`, `suffixIcon={<CalendarDays />}`, `inputReadOnly`, `format=""` and a 32 px width so only the icon shows. (Single-use exception to "shared-components first": the shared one cannot be controlled. Note it in a code comment.)
- `onWeekPick` and `toMonday` logic unchanged.

## 3. Day header (`LunchDay.tsx`)
```
<header class="flex h-8 items-center justify-between gap-2">
  <div class="flex min-w-0 items-center gap-2">
    <h3>{formatDayLabel(date)}</h3>
    {isToday && <span class="rounded-full bg-[color:var(--color-primary)] px-2 py-0.5 text-xs text-[color:var(--color-white)]">Today</span>}
  </div>
  <div class="flex items-center">
    {status !== NoLunch && <Tooltip Add item><Button type="text" Plus/></Tooltip>}
    <Tooltip No lunch><Button type="text" aria-pressed={isNoLunch} Ban/></Tooltip>
  </div>
</header>
```
- Remove the `<label>` + `Switch` block and the `Switch` import. `onNoLunchChangeHandler` in `LunchDay.hooks.ts` currently receives a change event; change it to a no-argument toggle that calls `onToggleNoLunch({ weekday, isNoLunch: status !== LunchDayStatus.NoLunch })`. Remove `switchName`.
- Pressed style: `text-[color:var(--color-primary)]` when on. No hex literals.
- Fixed `h-8` header keeps all five aligned.
- `LUNCH_DAY_COPY`: add `markNoLunch: "Mark as no lunch"`, `clearNoLunch: "Serve lunch"`; tooltip uses one or the other. Remove the now-unused `noLunch` string only if nothing else reads it (grep first).
- Add `LUNCH_DAY_ICON_SIZE` is already `LUNCH_DAY_ADD_ICON_SIZE` (18): reuse for `Ban`.

## 4. Equal-height cards (`LunchItemCard.tsx`)
Name span: `truncate` and `title={item.name}`. The meta line becomes a flex row: kind and price (`truncate`) and, when `isSpecial`, the "Special" label (`shrink-0`) on the same line. Every card is photo + one name line + one meta line.

## Commands
`pnpm --filter admin typecheck`, `npx eslint --fix <changed files>`, `pnpm -r lint`.
