# QA — apps/admin/43-lunch-mobile-day-tabs

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] At 390 px a tab strip Mon to Fri shows and exactly one day's items are visible
- [ ] The tab for today is selected on open when today is in the shown week; otherwise Monday
- [ ] Changing the week resets the selected tab by the same rule
- [ ] A tab shows a dot when its day has items or is No lunch, and no dot when empty
- [ ] Arrow keys move between tabs; `aria-selected` follows
- [ ] Item cards are horizontal with a 72 px photo; a long name shows two lines
- [ ] Tapping a card opens the full-width drawer; Delete is available there
- [ ] Add (`+`) and No lunch buttons work on the selected day
- [ ] Reordering by the drag handle still works on mobile
- [ ] The topbar at 360 px shows no clipped control; Today is an icon with an accessible name
- [ ] At 640 px and wider the five-column grid and card layout are exactly as before
