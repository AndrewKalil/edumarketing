# QA checklist
- [x] Settings lists "Business office" and no "Bank details" entry; the old `/settings/bank` address redirects to the settings start
- [x] The Business office section has a Business office card (hours, email) and a Bank details card (six fields in the stated order)
- [x] Each field autosaves into the draft and shows on Review & publish (checked with branch code)
- [x] Review & publish shows "Also updates 1 list item: How to pay" for a changed detail that a row links to
- [ ] Typing `[branch code]` or `[business email]` in a payment row offers the link; accepting it inserts the token
- [x] "Shows as:" displays the saved value, or the placeholder when empty
- [ ] The Help guide uses the new name
- [x] Both cards work at 390px with no sideways scroll
