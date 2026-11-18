import type { ChangeOp, ChangeState } from "../enums";

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

// Camelized draft_changes row (as returned by executeQuery). `field` keeps the snake_case column name.
export interface DraftChange {
  id: string;
  draftId: string;
  schoolId: string;
  seq: number;
  op: `${ChangeOp}`;
  tableName: string;
  rowId: string;
  field: string | null;
  oldValue: JsonValue | null;
  baseValue: JsonValue | null;
  newValue: JsonValue | null;
  state: `${ChangeState}`;
  publishedIn: number | null;
  createdBy: string;
  createdAt: string;
}

export interface ApplyDraftChangesOptions<TRow extends object> {
  liveRows: TRow[];
  changes: DraftChange[];
  tableName: string;
  // Singleton tables (school_profiles, school_branding) pass "schoolId".
  keyField?: string;
}

export interface GetEffectiveRowOptions<TRow extends object> {
  liveRow: TRow | null;
  changes: DraftChange[];
  tableName: string;
  rowId: string;
  keyField?: string;
}

export interface DraftOverlayRow<TRow> {
  row: TRow;
  hasPendingChanges: boolean;
  isNew: boolean;
}

export type UndoState = { canUndo: true } | { canUndo: false; dependentCount: number };

export interface PublishClosure {
  ids: string[];
  added: string[];
}

export interface ChangeGroup {
  tableName: string;
  rowId: string;
  changes: DraftChange[];
}

export interface DescribeChangeContext {
  labelFor: (tableName: string, rowId: string) => string | null;
}

export type OverlayRowMap = Map<string, Record<string, unknown>>;

export interface PatchRowOptions {
  rows: OverlayRowMap;
  rowId: string;
  key: string;
  value: unknown;
}

export interface ApplyChangeOptions {
  rows: OverlayRowMap;
  change: DraftChange;
  keyField: string;
}
