# Ticket 33 — QA checklist

Use scratchpad SQL (`docker exec -i supabase_db_edumarketing psql -U postgres`) with `request.jwt.claims` set to a dev user.

- [ ] `pnpm db:reset` applies both migrations with no error
- [ ] `pnpm db:types` adds `acquire_lock`, `dismiss_review_note`, `submit_draft(p_draft, p_note?)` and `drafts.submit_note`
- [ ] As `editor@`, after one `record_change`, `release_lock` then `acquire_lock` returns the draft id and recreates the lock row
- [ ] As `admin@` while `editor@` holds an active lock, `acquire_lock` raises `LOCKED` with the holder in `details`
- [ ] Set `edit_locks.last_activity_at` 16 minutes back: `acquire_lock` as `admin@` succeeds and `editor@`'s draft shows `lock_lost_reason = 'expired'`
- [ ] `acquire_lock` as `nobody@` raises `42501`
- [ ] `submit_draft(draft)` with no note still works; with a note it is stored; whitespace-only stores null
- [ ] Re-submitting a sent-back draft clears `review_note`
- [ ] `dismiss_review_note` as another user raises `42501`; as the owner clears the note
- [ ] Ticket 18's `recall_draft` wording in `backend/tickets/18-draft-engine-rpcs/context.md` no longer claims it re-acquires the lock
