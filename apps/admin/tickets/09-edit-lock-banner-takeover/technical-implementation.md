# Ticket 09 — Technical implementation

```ts
export enum LockState { Free = "free", Mine = "mine", Other = "other", Lost = "lost" }
export const getLockState = (status: LockStatus | null, draft: Draft | null): LockState => { ... };   // pure, tested
```
`EditLockProvider` query: `LOCK_QUERY_KEYS.status(schoolId)` → `get_lock_status`; `refetchInterval: 30_000`, `refetchOnWindowFocus: true`. Exposes `{ lockState, holderName, expiresAt, minutesLeft, doneEditing, takeOver }`; `doneEditing` → `release_lock` then invalidate; `takeOver` → `take_over_lock` then invalidate everything for the school (draft, overlay, lock).

`minutesLeft` is computed from `expiresAt` with a 1-second ticker only while `lockState === Mine` and under 3 minutes (no timers otherwise).

`useIsReadOnly()` = `lockState === Other || draftStatus in (Submitted, Conflicted)`; the draft-status cases show their own banners (tickets 11 and 12).

**Take over flow:** `TakeOverModal` (antd `Modal`, `destroyOnHidden`): "Take over editing from {name}? Their changes are kept as a draft. They'll see that an admin took over." Confirm → mutation → banner switches to Mine. Only rendered for `can.takeOverLock`.

## Tests
- `getLockState` table-driven (null status, mine, other active, other expired, lost with each reason)
- Banner texts and the minutes-left rounding
- Read-only context: inputs render read-only when another person holds the lock; "Add" buttons are gone/disabled with reason
- Take over visible only for admins; confirm calls the RPC once
- Lost-lock modal for `taken_over` and `expired`; "Continue editing" re-acquires when free and explains when not
- Polling interval and refocus refetch (fake timers)
- No timers run when not the holder
