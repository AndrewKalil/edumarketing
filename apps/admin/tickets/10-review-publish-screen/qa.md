# Ticket 10 — QA checklist

Setup (scratchpad SQL as the user via `request.jwt.claims`): the seed has no school year, so create one with `record_change` (op `create`, table `school_years`) and edit `school_branding` fields (e.g. `wordmark_line1`) with `record_change` (op `update`). The dev seed has a `school_branding` row per school but **no `school_profiles` row**, so an update to `school_profiles` records fine but fails at publish ("no longer exists"). Dev users: `editor@`, `admin@`, `platform@`.

- [ ] After editing 3 things, the screen lists them with old → new values, author and time
- [ ] **Undo** on the latest change puts the field back; the site and other changes are untouched
- [ ] **Undo** on an earlier change that has a later change on the same field is disabled with the explanation
- [ ] After **Done editing** (lock released), **Undo** still works (the lock is re-acquired)
- [ ] **Restore to here** shows a warning modal listing exactly the later changes; confirming removes them and keeps earlier ones
- [ ] Undone changes appear under "Show undone" and cannot be acted on
- [ ] Checkboxes default to all selected; unticking a change leaves it in the draft after publishing the rest
- [ ] Selecting a child item (a school year edit after its create) also selects the parent it depends on and says so
- [ ] "Check before publishing" with a school year whose end date is not after its start date shows the error summary and links to that item
- [ ] Publishing with that failing rule publishes nothing (the live row is unchanged)
- [ ] Publish and validate are disabled with a reason while the last edit is still saving
- [ ] Publishing as a school admin updates the live tables (`select` the row), shows the success toast, and lists the version in the activity log
- [ ] An editor sees **Submit for approval** and no Publish button
- [ ] A non-admin opening `/review?draft=<someone else's id>` sees their own draft or the empty state, never the other draft
- [ ] Works at 390px with actions in the overflow menu
- [ ] axe clean
