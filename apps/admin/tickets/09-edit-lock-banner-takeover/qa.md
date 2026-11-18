# Ticket 09 — QA checklist

Use two browsers (or one normal + one private window) signed in as two different editors.

- [ ] User A edits a field: A sees "You're editing" with **Done editing**; B sees the read-only banner naming A with the expiry
- [ ] B's inputs are read-only and "Add" actions are disabled with the reason beside them
- [ ] A clicks Done editing: B's banner disappears within 30 seconds (or on focus) and B can edit
- [ ] A stops editing for 15 minutes (use the dev clock helper): B can edit; A sees the "session ended" modal and their draft is intact
- [ ] In the last 3 minutes A sees the countdown
- [ ] A school admin sees **Take over**; confirming switches the lock to them; A sees "An admin took over editing" and keeps their draft
- [ ] An editor does not see **Take over**
- [ ] The banner text contains no pronouns
- [ ] Banners are announced to screen readers (`role="status"`)
