# Ticket 08 — Technical implementation

Tests are paused (project `CLAUDE.md`): no test files. The "Tests" section at the end is the behaviour list QA walks through by hand.

## Reality checks (what the DB and domain code actually do)
These were verified against `backend/supabase/migrations/20260101000800–1000*.sql`, `database.types.ts` and `packages/domain/src/draft/`. Each one changes the first draft of this ticket.

1. **`executeQuery` cannot wrap the draft RPCs.** It does `throw new Error(error.message)`, which drops the PostgREST `code` (`P0001`, `42501`, `22P02`…) and `details`. `LOCKED` carries `{user_id, expires_at}` in `details`, and cast failures are told apart by code. The drafts service therefore calls `supabase.rpc(...)` directly and throws a typed `DraftRpcError { message, code, details, isNetworkError }`. `getDraftErrorCode` from the domain still maps the message to `DraftErrorCode`.
2. **Network failure is a returned error, not a throw.** postgrest-js returns `{ error: { message: "TypeError: Failed to fetch", code: "" } }`. `isNetworkError` = empty `code` (or `navigator.onLine === false`).
3. **Reading the draft must filter by owner.** RLS (`changes_read`, `drafts_read`) also lets school admins read *other people's* drafts. The query is `drafts where school_id = :school and owner_id = :me and status = 'open'`, then its `draft_changes where state = 'pending'`. A submitted or conflicted draft is not "open", so `record_change` would start a new draft; ticket 09 keeps those screens read-only.
4. **One FIFO queue per school, not one chain per field.** The first plan serialised per `(table,row,field)`. That is not enough: a `create` and the later edits to that row (or a child row whose value references the parent's id) are different keys, yet the server numbers them by arrival and `link_dependencies` only links *earlier* changes. An edit that overtakes its `create` would publish in the wrong order. A single FIFO per school gives correct `seq`, correct dependencies and "replay in order" for free. Coalescing still applies to queued, not yet in flight, single-field updates of the same key (latest value wins).
5. **Overlay input is `server changes + queued entries`.** Optimistic update = the queue's pending entries are turned into synthetic `DraftChange`s (id `queued-<n>`, `seq` above the max server seq) and appended before `applyDraftChanges`. Nothing is written into the react-query cache, so a failed save simply disappears from the overlay.
6. **Values are sent as given, not deep-decamelized.** `preparePayload` is deep. Some columns are jsonb whose inner keys must not be renamed (`theme_tokens`, `focal_point`). Rule: an `update` value is sent exactly as `toJson(value)` returns it; a `create` row object has only its **top-level** keys converted to snake_case (shallow helper `toSnakeCaseKeys` in `drafts.utils.ts`). `field` is always passed snake_case by the caller; the overlay camelizes it itself.
7. **Empty text means `null`.** A cleared input is `""`, the effective value is `null`; comparing them would record a change on every blur of an untouched field. Text-style wrappers set `normalize: emptyToNull` on both the compared value and the sent value. The server's no-op check stays as the backstop.
8. **Registry facts the hooks rely on, not re-check:** singletons (`school_profiles`, `school_branding`) use `rowId = schoolId` and `update` only; `media` is `update` only; `archive`/`restore` only where `has_archive`. The server raises `22023`/`42501` for violations; they surface as `other` errors, never as a UI state, because these are developer mistakes.
9. **`record_changes` is atomic** (one transaction). A `LOCKED` on the second item rolls back the first. This is what the `drop` mode wants.
10. **Locked state needs `get_lock_status`.** Ticket 09 owns the banner and the polling provider, but 08 has to tell it a save was rejected. 08 adds `getLockStatus` to the drafts service and invalidates `DRAFT_QUERY_KEYS.lock(schoolId)` on `LOCKED`; 09 builds on that key.

## Service (`~services/drafts/`)
```
drafts.ts        # getOpenDraft, getDraftChanges, recordChange, recordChanges, getLockStatus
drafts.types.ts  # DraftRpcError, RecordChangeInput, RecordChangesInput, QueuedChange, LockStatus
drafts.constants.ts  # DRAFT_QUERY_KEYS, DRAFTS_TABLE, DRAFT_CHANGES_TABLE, RPC names
drafts.utils.ts  # toDraftRpcError, toSnakeCaseKeys, toRecordChangesPayload
index.ts
```
```ts
export const recordChange = async (input: RecordChangeInput): Promise<string | null> => {
  const { data, error } = await supabase.rpc(DraftRpc.RecordChange, {
    p_school: input.schoolId, p_op: input.op, p_table: input.tableName, p_row_id: input.rowId,
    p_field: input.field ?? undefined, p_value: input.value,   // JSON null is stored as SQL NULL; null id = no-op blur
  });
  if (error) throw toDraftRpcError(error);
  return data;
};
export const recordChanges = async (input: RecordChangesInput): Promise<string[]> => { /* p_changes: [{op, table, row_id, field, value}] */ };
export const getOpenDraft = (options: { schoolId: string; userId: string }) => /* executeQuery, plain table read: reads do not need the typed error */;
export const getDraftChanges = (draftId: string): Promise<DraftChange[]> => /* state = pending, order seq; executeQuery camelizes, `field` stays snake_case */;
export const getLockStatus = (schoolId: string) => /* rpc get_lock_status -> { heldBy, heldByName, expiresAt, isActive, isMine, lostReason } */;
```
Plain table reads keep using `executeQuery`. Only the RPC writes need the typed error.

## DraftProvider (`~providers/DraftProvider`)
Replaces the stub. Existing public contract (`status`, `pendingCount`, `onRetryHandler`) stays, so SaveStatus and ReviewChangesButton need no change.
- `useQuery` open draft for `(schoolId, me)` then its pending changes; key `DRAFT_QUERY_KEYS.current(schoolId)`; refetch every 30 s and on window focus (`EDIT_LOCK_TTL_MINUTES` is not involved).
- Owns one `SaveQueue` instance (a plain class, see below) and subscribes with `useSyncExternalStore`.
- Context value (memoised): `status`, `pendingCount` (server pending changes + queued entries), `onRetryHandler`, `enqueue`, `enqueueBatch`, `useOverlayRows` source (`overlayChanges`), `lastError`.
- After the queue drains successfully: `invalidateQueries(DRAFT_QUERY_KEYS.current)`.
- On `LOCKED`: `invalidateQueries(DRAFT_QUERY_KEYS.lock(schoolId))`.
- `useOverlayRows<TRow>({ tableName, liveRows, keyField })` (in `DraftProvider.hooks.ts`) = `applyDraftChanges` over `server changes + synthetic queued changes`.

## Save queue (`DraftProvider/SaveQueue/` — class + `.types.ts` + `.constants.ts`)
Not a hook: a framework-free class so it is simple to reason about, and the provider is its only owner (the original plan's `useSaveQueue` becomes `useDraftStatus().enqueue`).
- Entry: `{ id, kind: "change" | "batch", changes: RecordChangeInput[], draftId: string | null, createdAt }`. A `batch` goes to `record_changes`.
- FIFO; one entry in flight. Queued `change` entries with the same `(table,row,field)` coalesce to the latest value before they start.
- Status: `saving` while an entry is in flight, `saved` on drain, `offline` when the head fails with `isNetworkError` (wait for the `online` event, with a 10 s probe while it is `false`), `error` after 3 failed retries of a non-network, non-lock failure at 1 s / 3 s / 9 s (constants). `onRetryHandler` restarts the head.
- Persistence: queue mirrored to `localStorage` key `edumarketing.admin.saveQueue.<userId>.<schoolId>` (`~constants/storage.ts`), every read/write in try/catch.
- Boot replay: entries carry the `draftId` known when queued. Replay only if the user's current open draft id equals it, or it was `null` (first ever change). Otherwise the entry is discarded and the status store shows a one-line notice (the draft was published or discarded in the meantime; replaying onto a newer base would overwrite someone's work).
- Error routing (`mapDraftError`, constants for copy):

| Failure | Behaviour |
|---|---|
| `isNetworkError` | stays queued, status `offline`, replay in order |
| `LOCKED` | head entry and everything behind it for this school are **discarded**, fields revert to effective value (they bind to it), lock state invalidated. See open question 1 |
| `FORBIDDEN` | entry discarded, `message.error("You no longer have access to this section")`, revert |
| cast failure (`22P02`, `22007`, `22003`) | entry discarded, inline field error via the per-field callback (copy constant), status unchanged |
| anything else | retry x3 with backoff, then status `error` + Retry |

Per-field inline errors: `enqueue` accepts `onRejected?(error)`; the field hook passes its `setError`. Batches report through `onRejected` too.

## `useAutosaveField`
```ts
export const useAutosaveField = <TValue,>(options: UseAutosaveFieldOptions<TValue>) => { ... };
// options: { tableName, rowId, field /* snake_case column */, effectiveValue, mode, validate?, toJson?, normalize? }
// returns: { value, error, onChange, onBlur } — spread into a shared-components input
```
- `schoolId` comes from the tenant context, not from options.
- Local state seeded from `effectiveValue` and re-synced when `effectiveValue` changes (the server round trip wins); a field that is being edited is not overwritten mid-typing (re-sync only when the field is not focused or its local value equals the previous effective value).
- `commit`: `validate` → inline error and stop; `normalize` both sides; equal to effective → send nothing; else `enqueue`.
- Modes: `blur` commits in `onBlur`; `change` commits in `onChange`; `drop` and `confirm` are not field-level (see lists/rows below), so `useAutosaveField` accepts only `Blur | Change` and the type enforces it.
- `onChange` takes the `ChangeEvent`-like contract of the shared inputs (`event.target.value`); wrappers adapt `Select`, `Switch`, `DatePicker` through `createChangeEvent` if their native callback differs.
- Handlers are `useCallback`, exported hooks follow the file-separation rule (`useAutosaveField/{useAutosaveField.ts,.types.ts,.constants.ts,index.ts}`).

## `useAutosaveList` (`confirm` and `drop`)
- `commitAll(changes: AutosaveFieldChange[])`: compares each against the effective row, drops equal ones, sends the rest as one `record_changes` batch. Used by formik modals in `onSubmit`.
- `reorder({ tableName, orderedIds, currentRows })`: `sort_order` is rewritten for rows whose position changed only, one batch. `currentRows` is the overlay, so the comparison is against what the user sees.

## `useAutosaveRow`
`createRow({ tableName, initialValues })` → `crypto.randomUUID()`, records `create` with `toSnakeCaseKeys(initialValues)` (top-level only), returns the id immediately (the overlay shows the row from the queued entry, before the network answers). `archiveRow`, `restoreRow`, `deleteRow` record the matching ops with `field = null, value = null`. Child rows pass their parent id inside `initialValues`.

## Field wrappers (`~components/fields/*`)
`TextField`, `TextAreaField`, `MarkdownField`, `SelectField`, `SwitchField`, `DateField`, `TimeField`, `NumberField`: each is `useAutosaveField` + the matching shared-components input + `FormControlLabel`, one folder each with `.types.ts`. The exact `onChange`/`onBlur` contracts of `Select`, `Switch`, `DatePicker`, `TimePicker`, `MdEditor` are checked against the installed `@kalortech/shared-components@2.2.x` typings while writing each wrapper; any that cannot honour the contract is reported before it is wired, not worked around.

## Constants and types to add
- `~constants/storage.ts`: `SAVE_QUEUE_STORAGE_KEY_PREFIX`.
- `AutosaveMode` enum (`Blur`, `Change`), `SAVE_RETRY_DELAYS_MS = [1000, 3000, 9000]`, `OFFLINE_PROBE_MS = 10000`, `DRAFT_REFETCH_INTERVAL_MS = 30000`.
- Copy constants: access-lost message, cast-failure message, replay-discarded notice.

## Verification (no tests)
`pnpm -r typecheck`, `pnpm -r lint` (zero warnings), then a manual run against the local stack walking `qa.md`.

## Behaviour list (walked in QA, not automated)
- Blur with a changed value records once; unchanged records nothing; `change` mode records immediately
- Two quick edits to one field coalesce to the latest value and arrive in order
- A `create` followed at once by an edit to its row arrives in that order
- `LOCKED` reverts and invalidates the lock state; `FORBIDDEN` shows the access message
- Offline: edits queue, status shows Offline, replay on reconnect in order; reload replays from `localStorage` only when the open draft is still the same
- Reorder sends only changed positions, in one batch
- `createRow` returns a uuid and the new row appears via overlay before it is saved
- Invalid date shows an inline error and nothing is sent; incomplete required fields do NOT block saving
- Save-status transitions; a failing save shows Retry and succeeds on retry

## Open questions (need your call before code)
1. **`LOCKED`: revert or keep the typed text?** The original ticket said both ("revert field, keep the typed text as unsaved"). They conflict. Recommendation: revert (QA line "a field reverts" and ticket 09's read-only mode would show the effective value anyway). Keeping the text needs a parked-edits store that ticket 09's lost-lock modal would have to own.
2. **Wrapper scope in this ticket.** Nothing consumes the wrappers until the content screens (17+). Recommendation: build all eight as listed, since "no developer writes a save handler" is this ticket's promise, and verify each against the shared-components typings.
