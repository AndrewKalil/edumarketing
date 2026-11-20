# QA — apps/admin/39-lunch-item-drawer

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] Day cards span the full content width on desktop (five across on a wide screen)
- [ ] Clicking "+" beside a day's date opens an empty drawer for that day
- [ ] Drawer starts at the topbar line and ends at the page bottom; header and footer stay put while the body scrolls
- [ ] Save with an empty name is blocked and shows the error
- [ ] Save on a new item adds it to the day and increments the Review changes count by one batch
- [ ] Cancel on a new item writes nothing to the draft
- [ ] Clicking an item opens the drawer filled with its values; Save after changing several fields is one change batch
- [ ] Closing a dirty drawer asks "Discard changes?"
- [ ] Hovering an item card shows a trash button; confirming removes the item
- [ ] Drawer footer Delete (left) asks for confirmation and removes the item
- [ ] Deleting the last item of a draft-only week removes the week
- [ ] Adding an item on a week with no menu creates the week
- [ ] Item cards have no border; the drag handle still reorders
- [ ] The Terms page list still shows bordered rows
- [ ] Next-week banner is light orange with an orange border, warning icon and solid orange button; the button copies the week
- [ ] Mobile width: the drawer is full width
