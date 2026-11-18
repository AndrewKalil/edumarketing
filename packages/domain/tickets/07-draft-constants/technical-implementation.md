# Ticket 07 — Technical implementation

## Constants (`draft.constants.ts`)
```ts
export const EDIT_LOCK_TTL_MINUTES = 15;
export const ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS = 30;
export const REBUILD_QUIET_PERIOD_MINUTES = 5;
export const MESSAGE_RETENTION_MONTHS = 12;
export const CONTACT_RATE_LIMIT_PER_HOUR = 5;
export const INVITE_VALID_HOURS = 24;
```

## Overlay
```ts
export const applyDraftChanges = <TRow extends { id: string }>(
  options: ApplyDraftChangesOptions<TRow>,
): TRow[] => {
  const { liveRows, changes, tableName } = options;
  const pending = changes
    .filter((change) => change.tableName === tableName && change.state === ChangeState.Pending)
    .sort((a, b) => a.seq - b.seq);
  const byId = new Map(liveRows.map((row) => [row.id, row]));
  for (const change of pending) {
    switch (change.op) {
      case ChangeOp.Create:  byId.set(change.rowId, { ...(change.newValue as object), id: change.rowId } as TRow); break;
      case ChangeOp.Update:  patchField(byId, change.rowId, change.field, change.newValue); break;
      case ChangeOp.Archive: patchField(byId, change.rowId, "archivedAt", NOW_PLACEHOLDER); break;
      case ChangeOp.Restore: patchField(byId, change.rowId, "archivedAt", null); break;
      case ChangeOp.Delete:  byId.delete(change.rowId); break;
      default: { const unreachable: never = change.op; throw new Error(`Unhandled op: ${String(unreachable)}`); }
    }
  }
  return [...byId.values()];
};
```
Notes: `newValue` keys from the database are snake_case JSON; map them to camelCase with the same key conversion used for rows (a shared `camelizeKeys` from `@kalortech/shared-logic`), and the one documented cast (`as unknown as TRow`) lives in this function with a comment. Rows touched by a draft carry `hasPendingChanges: true` via a wrapper type so lists can show a "changed" dot.

## Undo mirror
```ts
export const getDependents = (changeId: string, changes: DraftChange[]): DraftChange[] => { ... };
export const canUndoChange = (changeId: string, changes: DraftChange[]): UndoState => {
  const dependents = getDependents(changeId, changes).filter(isPending);
  return dependents.length === 0 ? { canUndo: true } : { canUndo: false, dependentCount: dependents.length };
};
```
`getDependents` applies the three rules: (1) later pending change on the same `(table, row, field)`, (2) for a `create`, every later pending change on that row, (3) for a `create`, every later pending change whose serialized `newValue` contains its `rowId`.

## Review screen helpers
- `groupChangesByItem(changes)` → `[{ tableName, rowId, label, changes }]` ordered by first change
- `describeChange(change, context)` → "Changed title: 'Sports day' → 'Sports day moved to Friday'", "Created lunch week 16 Nov", "Archived 'Pre-K to Grade 3'" (labels via a `labelFor(table,row)` resolver passed in; no table-specific strings inside the function except a constants table of human field names)
- `getRestorePreview(changes, targetSeq)` → pending changes with `seq > targetSeq` (this is the list in the warning modal)
- `getPublishClosure(selectedIds, changes)` → `{ ids, added }` adding every pending dependency of a selected change; `added` drives the note "Also including 2 changes this depends on"

## Tests
- Overlay: create+update; update of a live row; archive then restore; delete; changes of other tables ignored; undone/dropped/published ignored; ordering by `seq` not array order; new row id is stable
- Undo: later edit of same field blocks; edit of a different field of the same row does not; create with a dependent item blocks; undone dependents do not block
- `getPublishClosure`: selecting a child adds its parent create; selecting a parent alone adds nothing
- `getRestorePreview`: exact list for a given seq
- Constants: equal `contracts/draft-constants.json`; `scripts/ci/check-draft-constants.ts` compares to the local database (CI)
