# Ticket 12 — QA checklist

Reproduce with two drafts: editor A and admin B both change the same event's title; B publishes.

- [x] A's draft becomes conflicted: banner with the date and the two options (ask an admin / start from scratch)
- [x] A cannot submit or publish a conflicted draft (code: `getSubmitBlockedReason`; publish needs the Review screen, which a conflicted draft never reaches as pending)
- [x] An admin opens **Resolve conflicts** and sees published vs draft value for the title
- [x] **Use published** drops A's change; **Keep draft** makes A's value win when published
- [x] After resolving all, A's draft is open again and editable
- [x] Different fields of the same row never conflict
- [x] An identical edit shows the "already published, removed" note
- [x] A row deleted underneath offers only **Use published**
- [x] **Start from scratch** confirms, discards the draft, and lets A begin a new one
