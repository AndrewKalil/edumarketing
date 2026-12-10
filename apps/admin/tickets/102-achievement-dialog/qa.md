# QA

- [ ] Plus button opens an empty dialog; nothing is created until Title and Year are filled
- [ ] Filling both creates the row in the draft; later edits autosave on blur
- [ ] Year accepts any text (`2018–19`) and creates no school year
- [ ] Suggestions show the current year label first, then used labels, without duplicates
- [ ] Clicking a suggestion fills the field and saves
- [ ] Photo upload requires alt text; removing the photo clears it
- [ ] Feature switch is disabled with a reason when 3 others are featured
- [ ] Turning a fourth on in another tab is stopped by the database with a readable message
- [ ] Archive and Restore icon buttons work from the dialog
- [ ] Footer says "Changes save to your draft as you type." and there is no Save button
- [ ] Read-only when the draft is locked by someone else
- [ ] Usable at 390px; eslint zero warnings; typecheck clean
