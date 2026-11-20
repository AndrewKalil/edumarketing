# QA — apps/admin/40-lunch-board-chrome

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] Breadcrumb reads "Lunch menus / Week of Mon 16 Nov"; it changes when the week changes
- [ ] Opening Lunch straight from the Dashboard does not show "Dashboard" in the breadcrumb
- [ ] Topbar shows Today, previous, next and a calendar button; no week text and no ISO date
- [ ] The calendar button opens a picker; choosing a date jumps to that week (and its Monday)
- [ ] All five day headers sit at the same height, including the day that is today
- [ ] Today shows a filled pill beside the date; no second "Today" line
- [ ] The first card of every column starts at the same vertical position
- [ ] The `Ban` button has a tooltip, announces its pressed state, and hides the `+` button when on
- [ ] Toggling it on an empty week creates the week as before; toggling it off restores the item list
- [ ] No "No lunch" switch row remains in any day
- [ ] A long name is cropped to one line with an ellipsis; hovering shows the full name
- [ ] Every item card in every column has the same height, including Special items
- [ ] Keyboard: every icon button is reachable and shows a focus ring
