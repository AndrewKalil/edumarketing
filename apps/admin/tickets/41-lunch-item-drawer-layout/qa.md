# QA — apps/admin/41-lunch-item-drawer-layout

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] At 1440×900, Name, Kind, Price and Day are all visible without scrolling in the New item drawer
- [ ] Photo shows as a 96×54 thumbnail with Replace and Remove beside it (edit mode, item has a photo)
- [ ] Set focus point still works from the compact photo row
- [ ] An item with no photo shows a compact "Add a photo" target; dropping or choosing a file uploads and shows the thumbnail
- [ ] Kind and Price sit side by side; both stay usable at the 28rem drawer width
- [ ] Title reads "New item · Mon 16 Nov" when opened from Monday's `+`
- [ ] Changing Day to Wednesday changes the title to "· Wed 18 Nov" before Save
- [ ] Edit title reads "Edit item · <day of the item>"
- [ ] Save, Cancel, Delete and the "Discard changes?" prompt behave exactly as in ticket 39
- [ ] The photo fields on Events, Announcements and Documents edit pages still show the wide layout
- [ ] Mobile width: the drawer is full width and every field is reachable by scrolling
