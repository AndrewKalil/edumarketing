# Admin ticket 43 — Lunch mobile day tabs

## Parent

`tickets/37-lunch-ux-polish`

## Why

At 390 px the board is five stacked days of full-width 16:9 photos: about 2,500 px of scrolling to see a week. The topbar also clips: the "Today" button is cut off and the week controls are cramped.

## End state

- Below 640 px (antd `sm` breakpoint), the board shows a tab strip Mon to Fri and **one** day at a time. Each tab shows the weekday and date number and a dot when that day has items or is No lunch. The selected tab starts on today if it is in the shown week, otherwise Monday, and resets on week change.
- Below 640 px, item cards are horizontal: 72 px square photo on the left, name, kind and price on the right. The drag handle and hover-only delete are replaced by the card tap (opens the drawer, where Delete already lives) and the always-visible handle.
- Topbar below 640 px: Today becomes an icon button (`CalendarCheck`), nothing clips, copy and repeat icons stay.
- Desktop and tablet layouts are untouched.

## Builds on

- `apps/admin/tickets/40-lunch-board-chrome`
- `apps/admin/tickets/39-lunch-item-drawer` (drawer is already full width on mobile)

## References

- `apps/admin/src/pages/LunchPage/{LunchBoard/,LunchDay/,LunchItemCard/,LunchTopBarActions/}`
- `isMobile` in `useLunchPage` (antd `Grid.useBreakpoint`)
