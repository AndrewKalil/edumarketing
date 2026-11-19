# Ticket 34 — QA checklist

- [x] A new announcement created with an empty title and text, then filled in, publishes (checked in the admin with Playwright)
- [x] A bad link replaced by a good one publishes; only the superseded value was invalid
- [x] A bad final link reports one error with the friendly constraint message and no "no longer exists" noise
- [x] An announcement that attaches a document created in the same draft publishes, with the link applied after both creates
- [ ] Unselecting the fill-in edits of a created row fails the check with the real constraint message (not run)
