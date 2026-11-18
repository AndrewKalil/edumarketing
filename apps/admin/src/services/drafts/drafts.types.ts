import type { JsonValue , ChangeOp, DraftChange } from "@edumarketing/domain";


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

export interface CurrentDraft {
  draftId: string | null;
  changes: DraftChange[];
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
  lostReason: string | null;
}

export interface DraftRpcErrorSource {
  message: string;
  code?: string;
  details?: string | null;
}
