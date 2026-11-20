# Admin ticket 35 — Remove edit-lock / readonly

## Parent

`tickets/36-events-calendar-redesign`

## Why

The edit-lock was built for concurrent multi-editor scenarios: "only one person may hold the lock and edit at a time." In practice each school tenant has at most one person editing, so the lock is never contested. The UI overhead — "Start editing / Done editing" toggle, amber lock when someone else holds it, "Take over" for admins, lost-lock modal, and all fields being readonly by default — slows down normal usage for no benefit.

## End state

- Every admin input field is immediately editable after page load. No "Start editing" required.
- The topbar no longer shows the LockIndicator widget.
- `LostLockModal` and `TakeOverModal` are gone.
- The backend `edit_locks` table and RPCs are **left in place** — `record_change` calls them silently and they self-manage with no contention. No migration needed.
- The draft → review → publish flow is completely unchanged.
- `useIsReadOnly()` is a no-op hook returning `false`, exported from `~hooks`, so field wrappers need only an import path change.

## Builds on

- `apps/admin/tickets/09-edit-lock-banner-takeover` — original lock UI implementation
- `apps/admin/tickets/12-lock-indicator` — the topbar LockIndicator

## References

- `apps/admin/src/providers/EditLockProvider/` — entire directory to delete
- `apps/admin/src/components/AppShell/TopBar/LockIndicator/` — entire directory to delete
- `apps/admin/src/components/LostLockModal/` — entire directory to delete
- `apps/admin/src/components/TakeOverModal/` — entire directory to delete
- `apps/admin/src/components/LockBanner/MineLockBanner/` — dead code, delete
- `apps/admin/src/components/LockBanner/OtherLockBanner/` — dead code, delete
- `apps/admin/src/components/LockBanner/LockBanner.utils.ts` — delete (only used by dead banners)
