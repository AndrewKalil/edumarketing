# Ticket 49 — QA checklist

- [ ] Delete an archived document, publish: the storage meter on Documents drops by the file size and the file is gone from Storage
- [ ] Replace a document file, publish: the old file is removed and the new one stays
- [ ] A duplicate of a document keeps its file when the original is deleted
- [ ] If the cleanup fails (offline), nothing breaks and it finishes next time an admin opens Documents or publishes
- [ ] An editor who is not a school admin never triggers the cleanup
