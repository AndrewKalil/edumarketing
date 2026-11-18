# Ticket 09 — QA checklist

Use two browsers (or one normal + one private window) signed in as two different editors (`editor@` and `multi@`, or `editor@` and `admin@`). To age a lock: scratchpad SQL `update edit_locks set last_activity_at = now() - interval '16 minutes';` (there is no dev clock helper).

- [ ] User A edits a field: A sees "You're editing" with **Done editing**; B sees the read-only banner naming A with the expiry
- [ ] B's inputs are read-only and "Add" actions are disabled with the reason beside them
- [ ] A clicks Done editing: B's banner disappears within 30 seconds (or on focus) and B can edit
- [ ] A's lock row aged 16 minutes: B can edit; A sees the "session ended" modal and the draft is intact
- [ ] In the last 3 minutes (`interval '13 minutes'`) A sees the countdown; before that, no countdown
- [ ] A school admin sees **Take over**; confirming switches the lock to them; A sees "An admin took over editing" and keeps the draft
- [ ] An editor does not see **Take over**
- [ ] In the lost modal, **Continue editing** re-acquires the lock when free; when someone else holds it, a message names them and nothing breaks
- [ ] **Review my changes** in the modal opens the review screen
- [ ] The banner text contains no pronouns
- [ ] Banners are announced to screen readers (`role="status"`)
- [ ] A user whose draft is `submitted` or `conflicted` (set by SQL) sees read-only inputs and no lock banner for editing
