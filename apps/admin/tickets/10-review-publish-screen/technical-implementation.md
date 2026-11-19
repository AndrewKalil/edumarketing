# Ticket 10 — Technical implementation

Tests are paused (project `CLAUDE.md`): no test files. The behaviour list at the end is what QA walks by hand.

## Reality checks (what the DB and code actually do)
Verified against `20260101001100_draft_undo.sql`, `…001300_draft_publish.sql`, `…001400_draft_merge.sql`, `packages/domain/src/draft/` and ticket 06/08 code.

1. **`/review` already exists as a placeholder.** `SCHOOL_SCREEN_ROUTES` has `{ path: Review, title: "Review changes" }` rendering `PlaceholderPage`. 10 removes that entry and adds a dedicated lazy route for `ReviewPage`. Access stays "every member"; what you can do inside is decided by role and draft status.
2. **Undo and Restore need an active lock** (`assert_owner_holds_lock` → `LOCKED`), and the owner may not hold it (Done editing, 15 idle minutes, after recall). Handlers go through `withLock`: `acquireLock` (ticket 33) then the RPC; a `LOCKED` from acquire shows who is editing and stops. Never "disabled because no lock".
3. **`undo_change` raises `HAS_DEPENDENTS` with the count in `details`**; `restore_to_change` returns the undone ids. `getDraftErrorCode` maps the message.
4. **The draft query only loads pending changes** (`getCurrentDraft`, ticket 08), and only the owner's open draft. The review screen needs more: undone changes (for "Show undone"), another person's submitted draft (reviewer mode), and the author's name and note. New service functions below; `DraftProvider` stays as is.
5. **The save queue can hold unsent edits.** Publish, validate, Undo and Restore are disabled while `status` is `saving` or `offline`/`error` and `pendingCount` includes queued entries, with reason "Waiting for your last edit to save." Otherwise the list the user is looking at would not match what the server publishes.
6. **`validate_publish` returns raw database messages.** Shape: `{ ok, errors: [{ change_id, table, row_id, field, code, message }] }`, and one error with `change_id: null` for deferred-constraint failures. `message` is `sqlerrm` (e.g. `new row for relation "school_years" violates check constraint "year_dates"`). 10 shows it under the item with its label and field; friendly per-constraint wording is added by the content tickets next to their tables (a `CONSTRAINT_MESSAGES` map in `drafts.constants.ts`, empty to start with `year_dates` filled in because school years exist today).
7. **`publish_changes` returns `{ version, published, merge: { checked, dropped, conflicted_drafts } }`.** A non-empty `conflicted_drafts` means other people's drafts now clash; the success message mentions the count (admin only).
8. **Publishing needs a closed selection** (`DEPENDENCY_MISSING`, ids in `details` as a JSON array). `getPublishClosure` already computes the closure client-side, so the error is only a stale-client fallback: add the ids, retry once.
9. **Old → new rendering today is text, boolean, date and null** (`formatValue` in the domain). Media thumbnails and "Moved to position N" for `sort_order` have no data to render yet (no media or ordered content in the seed); they land with the content tickets, in `ChangeRow`'s value renderer (`ChangeValue` with a `Record<ValueKind, Component>` map, so adding a kind is one entry).
10. **Row labels.** `describeChange` takes `labelFor(table, rowId)`; the registry today has 4 tables. `getChangeRowLabel` uses `CHANGE_TABLE_LABELS: Record<string, string>` (new, `~constants/drafts.ts`: `school_profiles` "School profile", `school_branding` "Branding", `school_years` "School year", `media` "Media") plus, for a `create`, a title-like field from `newValue` (`title`, `name`, `label`, first match). No live-data lookup yet: the first content ticket that needs names adds it to `getChangeRowLabel`. This replaces the planned `useOverlayLabels()`.
11. **Reviewer mode needs the owner's name.** `draft_changes.created_by` and `drafts.owner_id` point to `auth.users`, not `profiles`, so PostgREST cannot embed the name. The service reads `profiles` in a second query (`user_id in …`); `profiles_read` already lets a school admin read co-members.
12. **Draft and lock queries are invalidated together after every action:** `DRAFT_QUERY_KEYS.all`, `DASHBOARD_QUERY_KEYS.all`, `ACTIVITY_QUERY_KEYS.all` (names as already exported by those services).

13. **The dev seed has no `school_profiles` row.** Updating it records in the draft but `publish_changes` raises `P0002 Row … no longer exists`. Use `school_branding` (seeded) for QA until a content ticket seeds the profile. `year_dates` is an immediate check constraint, so a `create` with bad dates fails on its own even if a later `update` would fix it; the user undoes or restores. The review screen shows the friendly `CONSTRAINT_MESSAGES` text.
14. **Domain exports added** for the screen: `formatValue`, `humanizeField`, `toCamelCase` from `packages/domain` (`draft/index.ts`). The page shows loading / error / empty through a `Record<ReviewStatusKind, Component>` map (`ReviewLoading`, `ReviewLoadError`, `ReviewEmptyState`) because the lint rule allows one early return per component.

## Service additions (`~services/drafts/`)
```
drafts.ts            + getDraftForReview, undoChange, restoreToChange, validatePublish, publishChanges
drafts.constants.ts  + DraftRpc.UndoChange | RestoreToChange | ValidatePublish | PublishChanges; DRAFT_QUERY_KEYS.review(draftId); CONSTRAINT_MESSAGES
drafts.types.ts      + ReviewDraft, ValidatePublishResult, PublishError, PublishResult, PublishChangesInput
drafts.utils.ts      + parseMissingDependencyIds (details JSON array), toPublishErrors
```
```ts
getDraftForReview(draftId): Promise<ReviewDraft>
// ReviewDraft = { draftId, ownerId, ownerName, status, submitNote, reviewNote, submittedAt, changes: DraftChange[] }
// changes: state in ('pending','undone'), order seq. Two plain reads + one profiles read via executeQuery.
```
The four RPCs use `supabase.rpc` and throw `DraftRpcError` (`code`/`details` needed). `validatePublish` and `publishChanges` return the jsonb camelized by a local `camelizeJson` (already in `drafts.utils.ts`).

## `ReviewPage` (`~pages/ReviewPage/`)
```
ReviewPage.tsx / .hooks.ts / .types.ts / .constants.ts / .utils.ts / .module.scss / index.ts
ChangeGroup/  ChangeRow/ (+ ChangeValue/)  RestoreModal/  PublishBar/  ValidationSummary/  ReviewEmptyState/
```
`useReviewPage()` combines: `useSearchParams` (`draft`), `useDraftStatus` (own `draftId`, `status`, queue status), `useEditLock`, `usePermissions`, the `getDraftForReview` query, selection state, `useDisclosure` for the restore modal.

**Which draft is shown.** `?draft=<id>` and `can.publish()` and the id is not mine → reviewer mode (ticket 11; here only the data path). Otherwise my own draft: its id from the provider, else the empty state "Nothing to review yet." A non-admin passing someone else's id is ignored (RLS would return nothing anyway).
**Mode flags** (derived, no state): `isOwner`, `isReviewer`, `canEditDraft = isOwner && draftStatus === Open` (Undo/Restore only here), `canPublish = can.publish()`.

Derived with domain helpers: `groupChangesByItem` (pending only; the page filters undone rows into a separate list for "Show undone"), `canUndoChange`, `getRestorePreview`, `getPublishClosure`, `describeChange`.

## Handlers (all `useCallback`, declared before `return`)
- `onToggleSelectionHandler(changeId)`: add → `getPublishClosure([...selected, id])` and remember `added` for the line "Also including {k} changes this depends on"; remove → drop it and everything that depends on it (`getDependents`) after the inline confirm line "Unselecting this also unselects {k} changes that depend on it." (a small confirm step in the row, not a modal).
- `onUndoHandler(changeId)`: `withLock` → `undoChange`; `HAS_DEPENDENTS` → refetch + the standard message.
- `onRestoreOpenHandler(changeId)` opens `RestoreModal` with `getRestorePreview(changes, seq)`; `onRestoreConfirmHandler` → `withLock` → `restoreToChange`, remove undone ids from the selection.
- `onValidateHandler` → `validatePublish(draftId, selectedIds)`; errors with a `change_id` map to rows (outline + link that focuses the row); an error without one shows as a general line.
- `onPublishHandler` → `publishChanges`; success toast `"Published. The website will update within about {REBUILD_QUIET_PERIOD_MINUTES} minutes."` (+ "{n} other drafts now clash with it." when `merge.conflicted_drafts` is non-empty); invalidate per reality check 12. `DEPENDENCY_MISSING` → add ids, retry once. Any other failure → the same `ValidationSummary` and nothing changes.
- `onToggleShowUndoneHandler`, `onSelectAllHandler`.

## Change row (`ChangeRow.tsx`)
Checkbox (pending rows only) · field label · `ChangeValue old → new` (truncate + expand) · author (`ownerName` or "You") · time (`formatRelative` from the domain/dates package if present, else `formatDateTime`) · actions **Undo** and **Restore to here** (hidden when `!canEditDraft`; in an overflow menu below the mobile breakpoint). Disabled Undo shows `DisabledReason`: "{n} later changes depend on this. Undo them first, or restore to an earlier point." Undone rows (when shown) are muted, no checkbox, no actions.

## Restore modal copy
Title "Restore to this point?"; body "These {n} changes will be discarded:" + grouped list (max 10 then "and {k} more"); note "Your earlier changes stay in the draft. You can't redo this."; buttons **Restore** (danger) / **Cancel**, focus on Cancel.

## Publish bar
Sticky at the bottom: count selected, **Check before publishing**, then **Publish {n} changes** (primary, only `can.publish()`) or **Submit for approval** (others, ticket 11). Disabled when nothing is selected ("Select at least one change.") or the queue is not idle (reality check 5).

## Routing
`SchoolRoutePath.Review` stays. In `AppRoutes.tsx`: drop the placeholder entry from `SCHOOL_SCREEN_ROUTES`, add `<Route path={SchoolRoutePath.Review} element={<ReviewPage />} />` next to the dashboard (lazy like the others), export `ReviewPage` from `~pages`.

## Verification (no tests)
`pnpm --filter admin typecheck`, `pnpm --filter admin lint` (zero warnings), then walk `qa.md` as `editor@`, `admin@` using scratchpad SQL to create drafts and school years (the seed has no school year).

## Behaviour list (walked in QA)
- Grouping and order; old → new for text, boolean, date, empty; creates show "New …"
- Undo enabled/disabled by dependency state with the reason text; works after Done editing (acquires the lock)
- Restore modal lists exactly the later changes; confirm refreshes the list; the lock is acquired first
- Selection closure auto-selects dependencies and says so; unselecting a parent asks first
- Validation summary links focus the row; a failed publish keeps the draft intact
- Role gating: editor sees Submit, not Publish
- Show undone toggle; mobile overflow menu; axe
