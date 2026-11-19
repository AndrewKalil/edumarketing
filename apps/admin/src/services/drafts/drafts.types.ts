import type { ChangeOp, DraftChange, DraftStatus, JsonValue } from "@edumarketing/domain";


// One change as the app describes it. `field` is the snake_case column; `value` is the DB-shaped jsonb value.
export interface DraftChangeInput {
  op: ChangeOp;
  tableName: string;
  rowId: string;
  field: string | null;
  value: JsonValue | null;
}

export interface RecordChangeInput {
  schoolId: string;
  change: DraftChangeInput;
}

export interface RecordChangesInput {
  schoolId: string;
  changes: DraftChangeInput[];
}

// A type alias (not an interface) so it is assignable to the generated `Json` index signature.
export type RecordChangesPayloadEntry = {
  op: string;
  table: string;
  row_id: string;
  field: string | null;
  value: JsonValue | null;
};

// Mirrors drafts.lock_lost_reason: set when someone else took the lock from the owner.
export enum LockLostReason {
  TakenOver = "taken_over",
  Expired = "expired",
}

// The owner's draft in open | submitted | conflicted, with its pending changes.
export interface CurrentDraft {
  draftId: string | null;
  status: DraftStatus | null;
  reviewNote: string | null;
  submitNote: string | null;
  updatedAt: string | null;
  changes: DraftChange[];
}

// The draft row as read from the table (camelized).
export interface CurrentDraftRow {
  id: string;
  status: DraftStatus;
  reviewNote: string | null;
  submitNote: string | null;
  updatedAt: string;
}

export interface GetCurrentDraftOptions {
  schoolId: string;
  userId: string;
}

export interface LockStatus {
  heldBy: string | null;
  heldByName: string | null;
  expiresAt: string | null;
  isActive: boolean | null;
  isMine: boolean | null;
  lostReason: LockLostReason | null;
}

export interface DraftRpcErrorSource {
  message: string;
  code?: string;
  details?: string | null;
}
