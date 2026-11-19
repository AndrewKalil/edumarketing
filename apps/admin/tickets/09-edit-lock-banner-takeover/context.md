# Ticket 09 — Edit lock banner and take-over

## Parent
`tickets/07-admin-draft-workflow/context.md`

## Why this ticket exists
Only one person edits a school at a time. Everyone else must see, immediately and calmly, who is editing and when it frees up, and an admin must be able to take over after confirming. The person who loses the lock must understand why and keep their work.

## What you will have at the end
`EditLockProvider` + `useEditLock()`; banners for the four situations (free, mine, held by someone else, lost); read-only mode applied to all inputs; **Done editing**; admin **Take over** with confirmation; countdown in the last 3 minutes.

## What this builds on
Tickets 03, 08; backend 18 (`get_lock_status`, `take_over_lock`, `release_lock`) and backend 33 (`acquire_lock`, used by Continue editing, Undo and Restore).

## Key concepts
**Read-only is a context, not per-screen code.** `useIsReadOnly()` is true when someone else holds an active lock (or the draft is submitted/conflicted); every field wrapper reads it and renders as read-only text/disabled; list actions and "Add" buttons disappear or disable with the reason beside them.

**Banner copy** (no pronouns): "{name} is editing. Editing unlocks when the session ends or after 15 minutes without changes (about 9 minutes left)." For the holder: "You're editing" with **Done editing**; the last 3 minutes: "Your editing session ends in 2 minutes without changes."

**Losing the lock.** Reasons `expired` or `taken_over` (from `get_lock_status`): a modal explains ("An admin took over editing" / "Your editing session ended after 15 minutes without changes"), confirms the draft is kept, and offers **Continue editing** (re-acquire if free) or **Review my changes**.

**Take over** (school admin/platform admin only): confirmation modal naming the other person and stating that the changes made so far are kept as a draft.

**Polling.** `get_lock_status` every 30 s, on window focus and right after any save error; optional Supabase Realtime on `edit_locks` later.

## Affected files
`src/providers/EditLockProvider/*` (including `useIsReadOnly`, `useReadOnlyReason`), `src/components/{DraftBanners,LockBanner,LostLockModal,TakeOverModal}/*`, `src/providers/DraftProvider/*` and `src/services/drafts/*` (expose the owner's draft status), field wrappers (read-only support), `AppShell` (mounts `DraftBanners`)

## References
- `docs/schema.md` §2.11 ("How it feels in the admin")
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §12.3 (conflict copy style), §8.13 (banners)
- Backend `18-draft-engine-rpcs`
- `tickets/07-admin-draft-workflow/context.md` "Shared decisions" (wins over anything in this ticket that disagrees)
