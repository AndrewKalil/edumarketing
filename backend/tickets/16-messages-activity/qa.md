# Ticket 16 — QA checklist

- [ ] `pnpm db:reset` applies `0016` without error
- [ ] No authenticated user can insert a message directly
- [ ] School admin and editor of A can read A's messages; section editor cannot; school B's admin cannot
- [ ] `mark_message_read` sets `read_at`; calling again keeps the original timestamp
- [ ] `mark_message_unread` clears `read_at`
- [ ] Section editor calling `mark_message_read` gets "Message not found"
- [ ] Only school admin can `delete_message`; editor gets "Message not found"
- [ ] `purge_old_messages()` deletes rows older than 12 months only
- [ ] `authenticated` cannot execute `purge_old_messages()`
- [ ] Invalid email format and an over-long body are rejected
- [ ] `pnpm db:test` passes
