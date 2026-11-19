# Ticket 09 — Technical implementation

Tests are paused (project `CLAUDE.md`): no test files. The behaviour list at the end is what QA walks by hand.

## Reality checks (what the DB and code actually do)
Verified against `backend/supabase/migrations/20260101000900–1600*.sql` and the ticket 08 code.

1. **There is no "lost" lock state in the DB.** `get_lock_status` returns `{heldBy, heldByName, expiresAt, isActive, isMine, lostReason}`. `lostReason` (`taken_over` | `expired`) lives on the caller's draft and is set only when *someone else* acquires the lock (`acquire_edit_lock`) or an admin takes over. It is cleared when the owner re-acquires. So "lost" is not exclusive with "other": the usual case is Other holds the lock **and** `lostReason` is set. The first plan's single `LockState.Lost` becomes a separate `lostReason` plus modal.
2. **An expired lock row stays until someone replaces it.** `isActive = false` means free for everyone, including the old holder; the old holder's draft has no `lostReason` until another person takes it. `getLockState` therefore treats `!isActive` as Free.
3. **Re-acquire needs a new RPC.** The only way to get the lock was `record_change`; `undo_change`/`restore_to_change` need an active lock. Backend ticket 33 adds `acquire_lock(p_school)` (existing open draft only). **Continue editing**, Undo and Restore call it.
4. **`release_lock` leaves the draft open** (it deletes only the lock row). Done editing = release; no draft change.
5. **`submit_draft` deletes the owner's lock; `recall_draft` does not take it.** After recall the state is Free until the next edit or `acquire_lock`.
6. **Read-only also covers draft status, not only the lock.** `DraftProvider` read only `open` drafts, so a submitted or conflicted draft looked like "no draft" and the next `record_change` would hit the unique index (`23505`, not a typed error). The provider now reads the owner's draft in `open | submitted | conflicted` and exposes `draftStatus`, `reviewNote`, `submitNote`, `updatedAt`; `getCurrentDraft` filters on that set. `pendingCount` still counts pending changes only.
7. **`take_over_lock` needs `can_publish`** (school or platform admin), creates the admin's own empty draft if needed, and deletes the old lock. It returns the admin's draft id. If the admin's own draft is `conflicted` the RPC fails on the unique index; surfaced as a generic error (rare, accepted).
8. **Polling already exists for the draft** (30 s, `DRAFT_REFETCH_INTERVAL_MS`). The lock gets its own query with the same interval constant; `LOCKED` rejections already invalidate `DRAFT_QUERY_KEYS.lock(schoolId)` (ticket 08).
9. **Field wrappers already take `isReadOnly`.** "Read-only is a context" is done by OR-ing the prop with `useIsReadOnly()` inside each wrapper (one line each), not by editing screens.
10. **`LockStatus` is null for non-members** (`get_lock_status` has `where is_member(...)`); the provider treats null as Free.

## Service additions (`~services/drafts/`)
```
drafts.ts            + acquireLock, releaseLock, takeOverLock
drafts.constants.ts  + DraftRpc.AcquireLock | ReleaseLock | TakeOverLock; DRAFT_QUERY_KEYS.lock already exists
drafts.types.ts      + CurrentDraft gains { status, reviewNote, submitNote, updatedAt }; LockLostReason enum (TakenOver, Expired)
```
All three use `supabase.rpc` and throw `DraftRpcError` (same reason as ticket 08: `LOCKED` carries `{user_id, expires_at}` in `details`). `LockStatus.lostReason` is typed `LockLostReason | null`.

## `EditLockProvider` (`~providers/EditLockProvider/`)
Mounted inside `DraftProvider` in `SchoolRoute` (it reads `draftStatus`).
```
EditLockProvider.tsx / .types.ts / .constants.ts / .utils.ts / hooks/{useEditLock.ts,useIsReadOnly.ts,useReadOnlyReason.ts,index.ts}
```
```ts
export enum LockState { Free = "free", Mine = "mine", Other = "other" }
export const getLockState = (status: LockStatus | null): LockState => { ... };   // pure, in EditLockProvider.utils.ts
```
- `!status || !status.isActive || !status.heldBy` → Free; `isMine` → Mine; else Other.
- Query `DRAFT_QUERY_KEYS.lock(schoolId)` → `getLockStatus`, `refetchInterval: DRAFT_REFETCH_INTERVAL_MS`, `refetchOnWindowFocus: true`.
- Context value (memoised): `lockState`, `holderName`, `expiresAt`, `minutesLeft`, `lostReason`, `isLostModalOpen`, `onDoneEditingHandler`, `onTakeOverHandler`, `onContinueEditingHandler`, `onDismissLostHandler`, `isPending`.
- `onDoneEditingHandler` → `releaseLock` then invalidate lock. `onTakeOverHandler` → `takeOverLock` then invalidate `DRAFT_QUERY_KEYS.all` (draft, lock) and the dashboard/activity keys. `onContinueEditingHandler` → `acquireLock`; success invalidates lock and draft; `LOCKED` shows `message.info("{name} is editing now.")`, no throw.
- `minutesLeft = Math.ceil((expiresAt − now) / 60000)`. A 1-second ticker (`useEffect` + `setInterval`) runs only while `lockState === Mine` **and** under `LOCK_COUNTDOWN_MINUTES = 3`; otherwise no timer exists. The value re-syncs from every poll.
- `useIsReadOnly()` = `lockState === Other || draftStatus in (Submitted, Conflicted)`. `useReadOnlyReason(): string | null` returns the text for `DisabledReason` next to disabled "Add" buttons ("{name} is editing." / "Waiting for approval." / "Resolve the clash first.").
- Lost-lock modal opens when `lostReason !== null` and it has not been dismissed in this session (state keyed by reason; resets when `lostReason` returns to null or changes). **Continue editing** (acquire), **Review my changes** (`SchoolRoutePath.Review`, closes the modal). While not dismissed and the state is Other, **Continue editing** is not offered, only Review.

## Components (`~components/`)
Each one folder with `.types.ts`/`.constants.ts` per file-separation. Copy lives in `.constants.ts`.
- `DraftBanners` — mounted once in `AppShell` above the page content; picks **one** banner by priority: Conflicted > Submitted (ticket 11) > Other > Mine (shows the countdown only in the last 3 minutes) > SentBack (ticket 11). Uses a `Record<BannerKey, Component>` map (lint: no JSX outside `return`).
- `LockBanner` (variants `OtherLockBanner`, `MineLockBanner`) with `role="status"`; copy: "{name} is editing. Editing unlocks when the session ends or after 15 minutes without changes (about {n} minutes left)." / "You're editing" + **Done editing** / "Your editing session ends in {n} minutes without changes." No pronouns for any person.
- `LostLockModal` — "An admin took over editing." / "Your editing session ended after 15 minutes without changes." plus "Your changes are kept as a draft."
- `TakeOverModal` — antd `Modal`, `destroyOnHidden`: "Take over editing from {name}?" + "The changes made so far are kept as a draft, and the editor is told that an admin took over." Trigger button rendered only when `can.takeOverLock()`.

## Field wrappers
Each wrapper in `~components/fields/*`: `const isReadOnly = props.isReadOnly || useIsReadOnly()`-equivalent (call the hook first, then `||`). Nothing else changes.

## Verification (no tests)
`pnpm --filter admin typecheck`, `pnpm --filter admin lint` (zero warnings), then walk `qa.md` with two users.

## Behaviour list (walked in QA)
- `getLockState`: null status, expired lock, mine active, other active
- Banner priority and texts; minutes-left rounding (`Math.ceil`); countdown only for Mine under 3 minutes; no timer otherwise
- Inputs and "Add" actions are read-only/disabled with the reason when Other holds the lock or the draft is submitted/conflicted
- Done editing releases; the other browser unlocks on its next poll or on focus
- Lost modal for `taken_over` and `expired`; Continue editing re-acquires when free and explains when not; Review my changes navigates
- Take over visible only to admins; confirm calls `take_over_lock` once; the displaced editor gets the modal and keeps the draft
- Poll interval and refetch on focus
