# Ticket 07 — Admin draft workflow

## Why this ticket exists
The behaviour the owner asked for: no Save button; autosave on blur/drop/confirm; history with restore and undo; one editor at a time; admin-only publish; submit-for-approval for everyone else; safe merge or conflict. This ticket is the admin-side counterpart to ticket 03.

## Goals
- `useAutosaveField` hook (and variants for drop/confirm) calling `record_change`
- Edit-lock banner, heartbeat, expiry handling, take-over
- Review & publish screen: change list, restore-to-here, undo, checkboxes, dependencies
- Submit for approval and the admin's approval queue
- Conflict resolver
- Preview of the site with the draft applied

## Scope
In: `apps/admin` draft layer. Out: per-section screens (ticket 08), which consume these building blocks.

## What this builds on
Tickets 03 and 06; backend 33 (`acquire_lock`, submit note, dismiss review note).

## Shared decisions (single source: children must not contradict these)
Settled while aligning 09 to 12 with the real database. If a child ticket says otherwise, this list wins.
1. **Draft RPCs are called with `supabase.rpc`** and throw `DraftRpcError` (code, details, `isNetworkError`); `executeQuery` is for plain table reads only (08).
2. **Lock states are Free / Mine / Other.** A lost lock is `lostReason` (`taken_over` | `expired`) on the owner's draft, shown by a modal, not a state (09). An expired lock counts as Free.
3. **The owner's draft is read in `open | submitted | conflicted`.** Read-only = another person holds the lock, or the draft is `submitted` or `conflicted` (09). Only `open` drafts are editable.
4. **Undo, Restore and Continue editing acquire the lock first** with `acquire_lock` (backend 33); the lock is otherwise taken by the first `record_change`.
5. **Notes:** the owner's submit note is `drafts.submit_note`; the admin's send-back note is `drafts.review_note`; resubmitting clears the latter; **Dismiss** calls `dismiss_review_note` (backend 33, used in 11).
6. **Approvals page (`/approvals`) is the admin's list** of other people's drafts (submitted, plus open-older-than-7-days and conflicted as information). The dashboard items and the TopBar Approvals button lead there; `/review` always shows the viewer's own draft, or another's submitted draft with `?draft=<id>` in reviewer mode (10, 11).
7. **Only school and platform admins publish.** Reviewer mode hides Undo/Restore. Send back needs a note. Partial publish leaves the rest `submitted`.
8. **"The review screen blocks publishing X"** (used in content tickets) means: Check before publishing lists the error, and a publish attempt fails with the same summary and nothing goes live. Publish stays clickable; the database is the gate (10).
9. **Conflicts:** the owner-side banner and read-only state are built in 11; the admin resolver is 12 (not required until a conflict can be created by real content).
10. **Row labels** come from `CHANGE_TABLE_LABELS` (10), extended by each content ticket for its tables. Value renderers for media and reorder are added by the first content ticket that needs them.

## Children (all under `apps/admin/tickets/`)
`08-use-autosave-field`, `09-edit-lock-banner-takeover`, `10-review-publish-screen`, `11-submit-for-approval`, `12-conflict-resolver`, `13-preview`

## References
- `docs/schema.md` §2.11
- `sunland-design-pdfs/03_admin/21_preview-mode.pdf`, `09_announcement-edit.pdf`, `11_event-edit-validation-errors.pdf`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.10 (sticky bar), §10, §12
