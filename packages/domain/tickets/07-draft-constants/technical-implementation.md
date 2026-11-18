# Ticket 07 — Technical implementation

Tests are paused (project `CLAUDE.md`): no `draft.test.ts`, no vitest work. Verify with typecheck, lint and a throwaway script against the local DB.

## Engine facts these functions mirror (backend 17 + 18, "Fixes applied" 1-13)
- Latest `pending` change per `(table, row, field)` wins (apply in `seq` order).
- `undone`, `dropped`, `conflicted`, `published` changes are excluded.
- JSON `null` is stored as SQL `NULL`: `newValue === null` means "set to null".
- A `create` carries a whole-row object in `new_value`; `id`/`school_id` are forced from the draft on publish, denylisted keys are stripped.
- Singleton tables (`school_profiles`, `school_branding`, `key_column = 'school_id'`) have `row_id = school_id` and allow `update` only. Live rows have **no `id`** column.
- `media` (`any_editor`) also allows `update` only.
- `delete` is applied only to an archived live row. A row created and deleted in the same draft is not special-cased (publish fails with "no longer exists").
- `archive`/`restore` exist only for tables with `has_archive` (`school_years`; not profiles, branding, media). On publish `archived_at = now()`.
- Registry today: `school_profiles`, `school_branding`, `school_years`, `media`. Content tickets add rows, so nothing here may hardcode table names.
- `edit_lock_ttl_minutes()` = 15, mirrored by `EDIT_LOCK_TTL_MINUTES`. Error codes raised by RPCs: `LOCKED`, `FORBIDDEN`, `HAS_DEPENDENTS`, `DEPENDENCY_MISSING` (message equals the code; `detail` carries JSON).
- Undo is refused while a later pending change depends on it. Dependencies are written by `link_dependencies` at record time: for new change `c`, every earlier (`seq <`) **pending** change `d` of the same draft where (a) same table+row+field, or (b) `d` is the `create` of `c`'s row, or (c) `d` is a `create` whose `rowId` appears (case-insensitive) in `c.newValue`.
- `restore_to_change` marks every pending change with `seq > target` as `undone`, without a dependency check.
- Publish requires the selection to be closed under pending dependencies (`DEPENDENCY_MISSING` otherwise).

## Data shape the module receives
Server rows reach the admin through `executeQuery`, which deep-camelizes keys. So `DraftChange` is camelCase and `newValue`/`oldValue`/`baseValue` (including a create's row object) are already camelized. **`field` is a string value, not a key, so it stays snake_case** (`"starts_on"`); the overlay converts it with a local `toCamelCase`. No dependency on `@kalortech/shared-logic` (the domain package is pure TS; `ramda` only).

## Files
```
packages/domain/src/draft/
  draft.ts            # applyDraftChanges, getEffectiveRow, canUndoChange, getDependents,
                      #   getPublishClosure, getRestorePreview, groupChangesByItem, describeChange
  draft.types.ts
  draft.constants.ts
  draft.utils.ts      # pure helpers: toCamelCase, isPending, referencesRow, patchRow, ...
  index.ts
packages/domain/src/enums/enums.ts   # + ChangeOp, ChangeState, DraftStatus (mirror DB enums)
packages/domain/contracts/draft-constants.json
scripts/ci/check-draft-constants.ts
```
Update `src/index.ts` barrel with `export * from "./draft";`.

## Constants (`draft.constants.ts`)
```ts
export const EDIT_LOCK_TTL_MINUTES = 15;
export const ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS = 30;
export const REBUILD_QUIET_PERIOD_MINUTES = 5;
export const MESSAGE_RETENTION_MONTHS = 12;
export const CONTACT_RATE_LIMIT_PER_HOUR = 5;
export const INVITE_VALID_HOURS = 24;

export enum DraftErrorCode {
  Locked = "LOCKED",
  Forbidden = "FORBIDDEN",
  HasDependents = "HAS_DEPENDENTS",
  DependencyMissing = "DEPENDENCY_MISSING",
}

export const DEFAULT_ROW_KEY_FIELD = "id";
export const FIELD_LABELS: Record<string, string> = { ... };  // human names for describeChange; unknown field falls back to a humanised column name
```
`getDraftErrorCode(error: { message?: string })` returns the matching `DraftErrorCode | null` (utils).

## Types (`draft.types.ts`)
```ts
export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export interface DraftChange {
  id: string; draftId: string; schoolId: string; seq: number;
  op: ChangeOp; tableName: string; rowId: string; field: string | null;
  oldValue: JsonValue | null; baseValue: JsonValue | null; newValue: JsonValue | null;
  state: ChangeState; publishedIn: number | null; createdBy: string; createdAt: string;
}
export interface ApplyDraftChangesOptions<TRow extends object> {
  liveRows: TRow[]; changes: DraftChange[]; tableName: string;
  keyField?: string;            // default "id"; singletons pass "schoolId"
}
export interface DraftOverlayRow<TRow> { row: TRow; hasPendingChanges: boolean; isNew: boolean }
export type UndoState = { canUndo: true } | { canUndo: false; dependentCount: number };
export interface PublishClosure { ids: string[]; added: string[] }
export interface ChangeGroup { tableName: string; rowId: string; changes: DraftChange[] }
```

## Overlay
`applyDraftChanges` filters `changes` to `tableName` + `ChangeState.Pending`, sorts by `seq` (never trusts array order), seeds a `Map` from `liveRows` keyed by `row[keyField]`, then applies:
- `create`: row = `{ ...newValue, [keyField]: rowId }`, plus `schoolId = change.schoolId` (the server forces both). `isNew = true`.
- `update`: set `toCamelCase(field)` to `newValue` (null stays null). Row missing (no live, no create) → ignored; publish would fail with "no longer exists", the server stays authoritative.
- `archive`: `archivedAt = change.createdAt` (pure placeholder; DB writes `now()` at publish).
- `restore`: `archivedAt = null`.
- `delete`: remove the row (even if not archived; the DB enforces archive-before-delete).
- Exhaustive `never` default.

Rows touched by any applied change get `hasPendingChanges: true`. The single documented cast `as unknown as TRow` lives here. Live rows are never mutated.

`getEffectiveRow({ liveRow, changes, tableName, rowId, keyField })` runs the same pipeline on one row (a create with no live row yields the new row; a delete yields `null`).

## Undo mirror
`getDependents(changeId, changes)` returns later (`seq >`) pending changes of the same draft where the target is a dependency under the server rules: (a) same table+row+field, (b) target is a `create` and the dependent is on its row, (c) target is a `create` and `JSON.stringify(dependent.newValue).toLowerCase()` contains `target.rowId.toLowerCase()`. `canUndoChange` returns `UndoState`. A target that is not pending returns `{ canUndo: false, dependentCount: 0 }` (the server raises "Change is not pending").

## Review screen helpers
- `groupChangesByItem(changes)` → `ChangeGroup[]` for pending changes, grouped by `(tableName, rowId)`, ordered by first `seq`. Labels are resolved by the caller via `describeChange` context, not stored on the group.
- `describeChange(change, context)` → "Changed title: 'A' → 'B'", "Created ...", "Archived ...", "Restored ...", "Deleted ...". `context.labelFor(tableName, rowId)` resolves the item name; fields via `FIELD_LABELS` with a humanised fallback. No table-specific strings in the function.
- `getRestorePreview(changes, targetSeq)` → pending changes with `seq > targetSeq`, sorted by `seq` (exactly what `restore_to_change` undoes).
- `getPublishClosure(selectedIds, changes)` → `{ ids, added }`: **transitive** closure over pending dependencies (a dependency of a dependency is added too), `added` excludes the original selection. Non-pending ids in the selection are dropped (the server ignores them).

## Contract and CI check
`contracts/draft-constants.json` holds the six constants. `scripts/ci/check-draft-constants.ts` compares TS constants against the JSON and against the SQL. Today only `edit_lock_ttl_minutes()` exists in SQL; the script reads `backend/supabase/migrations/*.sql` (regex on `create function <name>() returns int ... select <N>`), so it needs no Docker. A constant whose SQL function does not exist yet is listed as `pending` in the JSON and skipped; backend ticket 08 (`announcement_default_expiry_days()`) and later tickets flip it on. Wire as `pnpm check:draft-constants` in the root `package.json`.

## Verification
`pnpm -r typecheck`, `pnpm -r lint` (zero warnings), `pnpm check:draft-constants`. No test files.
