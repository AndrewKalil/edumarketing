# Ticket 10 — QA checklist

- [ ] After editing 3 things, the screen lists them with old → new values, author and time
- [ ] **Undo** on the latest change puts the field back; the site and other changes are untouched
- [ ] **Undo** on an earlier change that has a later change on the same field is disabled with the explanation
- [ ] **Restore to here** shows a warning modal listing exactly the later changes; confirming removes them and keeps earlier ones
- [ ] Undone changes appear under "Show undone" and cannot be acted on
- [ ] Checkboxes default to all selected; unticking a change leaves it in the draft after publishing the rest
- [ ] Selecting a child item also selects the parent it depends on and says so
- [ ] "Check before publishing" with a student lacking consent shows the error summary and links to that item
- [ ] Publishing as a school admin makes the changes appear on the public site (staging/local rebuild) and shows the success toast
- [ ] Publishing with a failing rule publishes nothing (verify the live site is unchanged)
- [ ] An editor sees **Submit for approval** and no Publish button
- [ ] Works at 390px with actions in the overflow menu
- [ ] axe clean
