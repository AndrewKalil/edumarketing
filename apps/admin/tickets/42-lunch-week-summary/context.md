# Admin ticket 42 — Lunch week summary

## Parent

`tickets/37-lunch-ux-polish`

## Why

Seen in the browser: "Week details" (a title and notes for parents, both shown on the public site) sits below the board, so most people never find it; both fields were empty in the seed week. Nothing tells the editor which days have a menu: a day with no items silently shows "Menu to be confirmed" to families. The Repeat modal opens to a bare date picker with no explanation until a date is chosen.

Publish does not require every day to have a menu: a week needs at least one meal or a No lunch day, and an empty day is allowed (it reads "to be confirmed"). So the summary informs; it does not gate.

## End state

- A summary bar above the board: "4 of 5 days have a menu · 11 items", with the days that will read "to be confirmed" named ("Fri to be confirmed"). No-lunch days count as set. Hidden on a week with no menu (the empty-week panel already covers it).
- The bar's right side has a "Week details" button that expands the title and notes form in place. It starts collapsed unless the week already has a title or notes, in which case it starts open and the bar shows the title.
- The Week details card at the bottom of the page is gone.
- The Repeat modal opens with one sentence of explanation above the date: what is copied, up to when, and that weeks that already have a menu are skipped.

## Builds on

- `apps/admin/tickets/40-lunch-board-chrome`

## References

- `apps/admin/src/pages/LunchPage/{LunchPage.tsx,WeekDetails/,RepeatWeekModal/,LunchPage.utils.ts}`
- `packages/domain/src/lunch/lunch.constants.ts` (`LunchDayStatus`)
