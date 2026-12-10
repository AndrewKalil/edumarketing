# QA

- [x] Plus button opens an empty dialog; nothing is created until Title and Year are filled
- [x] Filling both creates the row in the draft; later edits autosave on blur
- [x] Year accepts any text (`2018–19`) and creates no school year
- [x] Suggestions show the current year label first, then used labels, without duplicates
- [x] Clicking a suggestion fills the field and saves
- [x] Photo upload requires alt text; removing the photo clears it
- [x] Feature switch is disabled with a reason when 3 others are featured
- [x] Turning a fourth on in another tab is stopped by the database with a readable message
- [x] Archive and Restore icon buttons work from the dialog
- [x] Footer says "Changes save to your draft as you type." and there is no Save button
- [~] Read-only when the draft is locked by someone else (n/a: edit lock removed, ticket 35-remove-edit-lock)
- [x] Usable at 390px; eslint zero warnings; typecheck clean
