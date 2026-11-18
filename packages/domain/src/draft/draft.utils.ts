import { ChangeOp, ChangeState } from "../enums";
import { ARCHIVED_AT_FIELD, DraftErrorCode, EMPTY_VALUE_LABEL, SCHOOL_ID_FIELD } from "./draft.constants";
import type { ApplyChangeOptions, DraftChange, JsonValue, PatchRowOptions } from "./draft.types";

export const toCamelCase = (value: string): string =>
  value.replace(/_+([a-z0-9])/g, (_match, character: string) => character.toUpperCase());

export const humanizeField = (field: string): string =>
  field
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .toLowerCase();

export const isPending = (change: DraftChange): boolean => change.state === `${ChangeState.Pending}`;

export const bySeq = (a: DraftChange, b: DraftChange): number => a.seq - b.seq;

export const getPendingChanges = (changes: DraftChange[]): DraftChange[] =>
  changes.filter(isPending).sort(bySeq);

export const isSameField = (a: DraftChange, b: DraftChange): boolean =>
  a.tableName === b.tableName && a.rowId === b.rowId && a.field === b.field;

// Mirrors link_dependencies: ids are random uuids, so a case-insensitive text scan is safe.
export const valueReferencesRow = (value: JsonValue | null, rowId: string): boolean =>
  value !== null && JSON.stringify(value).toLowerCase().includes(rowId.toLowerCase());

// True when `later` was linked to `earlier` by the server rules (link_dependencies).
export const dependsOn = (later: DraftChange, earlier: DraftChange): boolean => {
  if (earlier.id === later.id || earlier.seq >= later.seq) return false;
  if (isSameField(later, earlier)) return true;
  if (earlier.op !== `${ChangeOp.Create}`) return false;
  return (
    (earlier.tableName === later.tableName && earlier.rowId === later.rowId) ||
    valueReferencesRow(later.newValue, earlier.rowId)
  );
};

export const getDraftErrorCode = (error: { message?: string }): DraftErrorCode | null => {
  const message = error.message ?? "";
  return Object.values(DraftErrorCode).find((code) => message.includes(code)) ?? null;
};

export const buildCreatedRow = (change: DraftChange, keyField: string): Record<string, unknown> => {
  const { newValue } = change;
  const base = typeof newValue === "object" && newValue !== null && !Array.isArray(newValue) ? newValue : {};
  return { ...base, [keyField]: change.rowId, [SCHOOL_ID_FIELD]: change.schoolId };
};

const patchRow = (options: PatchRowOptions): void => {
  const { rows, rowId, key, value } = options;
  const current = rows.get(rowId);
  if (current !== undefined) rows.set(rowId, { ...current, [key]: value });
};

export const applyChange = (options: ApplyChangeOptions): void => {
  const { rows, change, keyField } = options;
  const op = change.op as ChangeOp;
  switch (op) {
    case ChangeOp.Create:
      rows.set(change.rowId, buildCreatedRow(change, keyField));
      break;
    case ChangeOp.Update:
      if (change.field !== null) patchRow({ rows, rowId: change.rowId, key: toCamelCase(change.field), value: change.newValue });
      break;
    case ChangeOp.Archive:
      // Placeholder: the database writes now() at publish.
      patchRow({ rows, rowId: change.rowId, key: ARCHIVED_AT_FIELD, value: change.createdAt });
      break;
    case ChangeOp.Restore:
      patchRow({ rows, rowId: change.rowId, key: ARCHIVED_AT_FIELD, value: null });
      break;
    case ChangeOp.Delete:
      rows.delete(change.rowId);
      break;
    default: {
      const unreachable: never = op;
      throw new Error(`Unhandled op: ${String(unreachable)}`);
    }
  }
};

export const formatValue = (value: JsonValue | null): string => {
  if (value === null) return EMPTY_VALUE_LABEL;
  return typeof value === "string" ? `'${value}'` : JSON.stringify(value);
};
