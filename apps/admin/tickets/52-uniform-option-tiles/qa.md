# QA — apps/admin/52-uniform-option-tiles

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] At 1440 px a group of 4 options shows all four plus the Add option tile in one row
- [ ] At 1280 px the grid is 6 per row; at 800 px, 4; at 390 px, 2
- [ ] A long caption wraps to two lines and shows the full text on hover
- [ ] No description line appears under any tile
- [ ] A tile with a photo and no description shows an "Add description" badge; clicking the tile opens the edit dialog
- [ ] A decorative image does not show the badge
- [ ] A tile with no photo still shows the warning border and "Add photo"
- [ ] Adding a description in the dialog removes the badge without a reload
- [ ] The topbar badge counts options missing a photo or a description and reads "1 option needs a photo or description" for one
- [ ] The badge disappears when none are missing
- [ ] Below 1024 px the grip and remove buttons are visible without hover
- [ ] The Add option tile ends the grid and adds an option that opens its dialog straight away
- [ ] Drag reorder of options still works and persists in my draft
- [ ] Axe reports no new violations at 390 px and 1440 px
