# QA — apps/admin/42-lunch-week-summary

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] A fully set week reads "5 of 5 days have a menu · N items" with no second sentence
- [ ] A week where Friday has no items reads "4 of 5 days have a menu" and "Fri to be confirmed."
- [ ] A No lunch day counts as having a menu and does not add to the item count
- [ ] Singular item count reads "1 item"
- [ ] The bar is hidden on a week with no menu; the empty-week panel still shows
- [ ] The summary updates immediately after adding, deleting or moving an item, and after toggling No lunch
- [ ] "Week details" expands and collapses in place; `aria-expanded` follows
- [ ] A week with a title or notes opens expanded; a blank week opens collapsed
- [ ] Changing week resets the expanded state to that week's rule
- [ ] Editing the title or notes still autosaves into the draft and shows in Review changes
- [ ] No Week details card remains below the board
- [ ] The Repeat modal shows the explanation before a date is chosen; the will copy / skipped list still appears after
