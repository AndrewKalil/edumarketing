# Technical implementation — 42-lunch-week-summary

## 1. Summary data (`LunchPage.utils.ts` + `.types.ts`)
```ts
export interface LunchWeekSummary {
  servedDays: number;          // days with >= 1 item
  noLunchDays: number;         // days with isNoLunch
  unconfirmedWeekdays: number[]; // neither of the above
  itemCount: number;
}
export const getLunchWeekSummary = (columns: LunchDayColumn[]): LunchWeekSummary => ...
```
"Has a menu" = `servedDays + noLunchDays`. Unit tests are paused; keep it pure so they can be added later.

## 2. `LunchWeekSummaryBar/` (new sibling folder)
Props: `summary`, `week` (`LunchWeek`), `isDetailsOpen`, `onToggleDetails`, `weekdayLabels` (map weekday to "Fri").
- Left text: `` `${hasMenu} of 5 days have a menu · ${itemCount} items` `` (singular "1 item"). If `unconfirmedWeekdays.length > 0`, a second muted sentence: "Fri to be confirmed." Sentence case, no all-caps, no accent colours. Warn colour is not used: this is information.
- Right: `Button type="text"` "Week details" with a `ChevronDown` / `ChevronUp` icon, `aria-expanded`. When collapsed and the week has a title, show it truncated before the button.
- Copy in `LunchWeekSummaryBar.constants.ts`, helper `formatSummaryText` in `.utils.ts`.

## 3. `LunchPage.tsx`
- Render the bar below `NextWeekBanner` when `weekView !== null`.
- `isDetailsOpen` state lives in `useLunchPage` (`useDisclosure`); initial value `Boolean(week.title || week.notesMd)`; reset on week change (the existing `goToMonday` callback).
- `<WeekDetails>` renders directly under the bar only when open; remove it from below the board. Inside `WeekDetails.tsx` drop the `CardSection` wrapper in favour of a plain bordered block (same fields, same autosave `TextField` / `TextAreaField`).

## 4. Repeat modal intro
`RepeatWeekModal.constants.ts`: `REPEAT_WEEK_COPY.intro = "Copies this week's menu to each following week up to the date you pick. Weeks that already have a menu are skipped."`. Render as `<p className="m-0 text-sm text-[color:var(--color-muted)]">` above the date field.

## Commands
`pnpm --filter admin typecheck`, `npx eslint --fix <changed files>`, `pnpm -r lint`.
