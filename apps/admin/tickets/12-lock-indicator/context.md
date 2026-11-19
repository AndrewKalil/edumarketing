# 12 — Lock indicator in topbar + start-editing gate

## Parent

`tickets/34-admin-edit-ux/`

## Why

The lock banner (`MineLockBanner`, `OtherLockBanner`) renders inside the scrolling page body via `DraftBanners`. It disappears when you scroll. Editing is implicit — landing on an edit page immediately makes fields live, with no deliberate "I'm editing" moment.

## End state

- A new `LockIndicator` topbar widget reads `useEditLock()` and self-renders:
  - Lock `Free`: pencil icon + "Start editing" text — clicking calls `onContinueEditingHandler` (acquires lock).
  - Lock `Mine`: check icon + "Done editing" (+ countdown warning if `minutesLeft ≤ 3`) — clicking calls `onDoneEditingHandler`.
  - Lock `Other`: amber lock icon, tooltip = `"{holderName} is editing"` — admins see a "Take over" action.
- `useIsReadOnly` returns `true` for `Free` as well as `Other`/`Submitted`/`Conflicted` — editable only when `Mine`.
- `MineLockBanner` and `OtherLockBanner` are removed from `DraftBanners` (topbar owns them). Conflict/Submitted/SentBack banners stay.

## Builds on

- `11-topbar-actions` — topbar widget pattern

## References

- `apps/admin/src/providers/EditLockProvider/hooks/useIsReadOnly.ts` — one-line gate change
- `apps/admin/src/providers/EditLockProvider/hooks/useEditLock.ts` — lock state source
- `apps/admin/src/components/DraftBanners/DraftBanners.{constants,utils}.ts` — remove Mine/Other cases
- `apps/admin/src/components/LockBanner/OtherLockBanner/OtherLockBanner.hooks.ts` — logic to migrate
- `apps/admin/src/components/TakeOverModal/` — reused directly
- `apps/admin/src/styles/theme-defaults.scss` — `--color-accent` for warning amber
