import { ChangeOp } from "../enums";
import { DEFAULT_ITEM_LABEL, DEFAULT_ROW_KEY_FIELD, FIELD_LABELS } from "./draft.constants";
import {
  applyChange,
  bySeq,
  dependsOn,
  formatValue,
  getPendingChanges,
  humanizeField,
  isPending,
  toCamelCase,
} from "./draft.utils";
import type {
  ApplyDraftChangesOptions,
  ChangeGroup,
  DescribeChangeContext,
  DraftChange,
  DraftOverlayRow,
  GetEffectiveRowOptions,
  OverlayRowMap,
  PublishClosure,
  UndoState,
} from "./draft.types";

// Live rows + pending changes (applied in seq order) = what the admin lists and Preview show.
export const applyDraftChanges = <TRow extends object>(
  options: ApplyDraftChangesOptions<TRow>,
): DraftOverlayRow<TRow>[] => {
  const { liveRows, changes, tableName, keyField = DEFAULT_ROW_KEY_FIELD } = options;
  const pending = getPendingChanges(changes).filter((change) => change.tableName === tableName);

  const rows: OverlayRowMap = new Map();
  liveRows.forEach((liveRow) => {
    const record: Record<string, unknown> = Object.fromEntries(Object.entries(liveRow));
    rows.set(String(record[keyField]), record);
  });

  const touchedIds = new Set<string>();
  const createdIds = new Set<string>();
  pending.forEach((change) => {
    applyChange({ rows, change, keyField });
    touchedIds.add(change.rowId);
    if (change.op === `${ChangeOp.Create}`) createdIds.add(change.rowId);
  });

  // The one documented cast: rows are built generically from the live row shape plus camelized change values.
  return [...rows.entries()].map(([rowId, row]) => ({
    row: row as unknown as TRow,
    hasPendingChanges: touchedIds.has(rowId),
    isNew: createdIds.has(rowId),
  }));
};

export const getEffectiveRow = <TRow extends object>(
  options: GetEffectiveRowOptions<TRow>,
): DraftOverlayRow<TRow> | null => {
  const { liveRow, changes, tableName, rowId, keyField = DEFAULT_ROW_KEY_FIELD } = options;
  const rowChanges = changes.filter((change) => change.rowId === rowId);
  const overlay = applyDraftChanges<TRow>({
    liveRows: liveRow === null ? [] : [liveRow],
    changes: rowChanges,
    tableName,
    keyField,
  });
  return overlay.find((entry) => String((entry.row as Record<string, unknown>)[keyField]) === rowId) ?? null;
};

// Later pending changes that the server linked to this one; they block its undo.
export const getDependents = (changeId: string, changes: DraftChange[]): DraftChange[] => {
  const target = changes.find((change) => change.id === changeId);
  if (target === undefined) return [];
  return changes.filter((change) => isPending(change) && dependsOn(change, target)).sort(bySeq);
};

export const canUndoChange = (changeId: string, changes: DraftChange[]): UndoState => {
  const target = changes.find((change) => change.id === changeId);
  if (target === undefined || !isPending(target)) return { canUndo: false, dependentCount: 0 };
  const dependents = getDependents(changeId, changes);
  return dependents.length === 0 ? { canUndo: true } : { canUndo: false, dependentCount: dependents.length };
};

// Pending changes after the target: exactly what restore_to_change marks undone.
export const getRestorePreview = (changes: DraftChange[], targetSeq: number): DraftChange[] =>
  getPendingChanges(changes).filter((change) => change.seq > targetSeq);

// Selection plus every pending dependency, transitively (publish needs a closed selection).
export const getPublishClosure = (selectedIds: string[], changes: DraftChange[]): PublishClosure => {
  const pending = getPendingChanges(changes);
  const selected = new Set(selectedIds.filter((id) => pending.some((change) => change.id === id)));
  const original = new Set(selected);
  const queue = [...selected];

  while (queue.length > 0) {
    const currentId = queue.pop();
    const current = pending.find((change) => change.id === currentId);
    if (current === undefined) continue;
    pending
      .filter((candidate) => !selected.has(candidate.id) && dependsOn(current, candidate))
      .forEach((dependency) => {
        selected.add(dependency.id);
        queue.push(dependency.id);
      });
  }

  const ids = pending.filter((change) => selected.has(change.id)).map((change) => change.id);
  return { ids, added: ids.filter((id) => !original.has(id)) };
};

export const groupChangesByItem = (changes: DraftChange[]): ChangeGroup[] => {
  const groups = new Map<string, ChangeGroup>();
  getPendingChanges(changes).forEach((change) => {
    const key = `${change.tableName}:${change.rowId}`;
    const group = groups.get(key) ?? { tableName: change.tableName, rowId: change.rowId, changes: [] };
    group.changes.push(change);
    groups.set(key, group);
  });
  return [...groups.values()];
};

export const describeChange = (change: DraftChange, context: DescribeChangeContext): string => {
  const label = context.labelFor(change.tableName, change.rowId) ?? DEFAULT_ITEM_LABEL;
  const op = change.op as ChangeOp;
  switch (op) {
    case ChangeOp.Create:
      return `Created ${label}`;
    case ChangeOp.Update: {
      const field = change.field === null ? DEFAULT_ITEM_LABEL : toCamelCase(change.field);
      const fieldLabel = FIELD_LABELS[field] ?? humanizeField(field);
      return `Changed ${fieldLabel} of ${label}: ${formatValue(change.oldValue)} → ${formatValue(change.newValue)}`;
    }
    case ChangeOp.Archive:
      return `Archived ${label}`;
    case ChangeOp.Restore:
      return `Restored ${label}`;
    case ChangeOp.Delete:
      return `Deleted ${label}`;
    default: {
      const unreachable: never = op;
      throw new Error(`Unhandled op: ${String(unreachable)}`);
    }
  }
};
