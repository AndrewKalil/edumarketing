# Ticket 33 — Acquire lock, submit note, dismiss review note

## Parent
`tickets/03-draft-engine/context.md`

## Why this ticket exists
Building admin tickets 09 and 11 against ticket 18's RPCs exposed three gaps. Ticket 18's migrations are merged, so these are fixed forward.

1. **No way to take the lock without making an edit.** `acquire_edit_lock` is internal (execute revoked), `record_change` is the only caller. `undo_change` and `restore_to_change` need an active lock (`assert_owner_holds_lock`), so after **Done editing**, 15 idle minutes, or a submit/recall the owner cannot Undo or Restore, and the lost-lock modal cannot offer **Continue editing**.
2. **No submit note.** `submit_draft(p_draft)` takes no note and `drafts` has no column for one. Ticket 11 wants "Changes from {name}" with their note.
3. **No way to dismiss a sent-back note.** `send_back_draft` sets `drafts.review_note`; nothing clears it, not even a resubmit.

Also corrected: ticket 18's table says `recall_draft` "re-acquires the lock if free". It does not (it only flips `submitted → open`); the lock is taken by the next `record_change` or by `acquire_lock` below.

## What you will have at the end
Two migrations, `20260101001500_draft_acquire_lock.sql` and `20260101001600_draft_submit_note.sql`:

| Function | Who | What |
|---|---|---|
| `acquire_lock(p_school) → uuid` | owner of an open draft | Takes the lock for the caller's open draft (raises `LOCKED` with `{user_id, expires_at}` when someone else is editing). Returns the draft id |
| `submit_draft(p_draft, p_note default null)` | owner | As before, plus stores `drafts.submit_note` and clears `review_note` |
| `dismiss_review_note(p_draft)` | owner, draft `open` | Sets `review_note = null` |

## What this builds on
Ticket 18 (lock, lifecycle migrations), 17 (`drafts`).

## Key concepts
**`acquire_lock` never creates a draft.** It needs an existing `open` draft of the caller; otherwise `22023 'No open draft'`. A first edit still creates the draft and takes the lock through `record_change`.
**One concern per migration.** The lock RPC is one file, the note changes the other.
**Dropping and recreating `submit_draft`.** Changing the argument list needs `drop function submit_draft(uuid)`; the new two-argument function keeps the same name, so a call with one argument still works (default).

## Affected files
- `backend/supabase/migrations/20260101001500_draft_acquire_lock.sql`
- `backend/supabase/migrations/20260101001600_draft_submit_note.sql`
- `backend/types/database.types.ts` (regenerated: `pnpm db:types`)
- `backend/tickets/18-draft-engine-rpcs/context.md` (recall wording fixed)
- No pgTAP files while tests are paused (project `CLAUDE.md`)

## References
- `docs/schema.md` §2.11 (draft lifecycle)
- `backend/supabase/migrations/20260101000900_draft_lock.sql`, `…001200_draft_lifecycle.sql`
- `apps/admin/tickets/09-edit-lock-banner-takeover`, `11-submit-for-approval`
