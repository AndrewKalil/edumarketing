import { ChangeOp } from "@edumarketing/domain";
import type { Database } from "@edumarketing/backend/types";

export const DRAFTS_TABLE = "drafts";
export const DRAFT_CHANGES_TABLE = "draft_changes";

export enum DraftRpc {
  RecordChange = "record_change",
  RecordChanges = "record_changes",
  GetLockStatus = "get_lock_status",
}

export const DRAFT_QUERY_KEYS = {
  all: ["drafts"],
  current: (schoolId: string) => ["drafts", "current", schoolId],
  lock: (schoolId: string) => ["drafts", "lock", schoolId],
};

// The enum values are the DB values; the map gives the typed literal the RPC signature wants.
export const CHANGE_OP_TO_DB: Record<ChangeOp, Database["public"]["Enums"]["change_op"]> = {
  [ChangeOp.Create]: "create",
  [ChangeOp.Update]: "update",
  [ChangeOp.Archive]: "archive",
  [ChangeOp.Restore]: "restore",
  [ChangeOp.Delete]: "delete",
};

// PostgREST error codes: a failed fetch comes back with an empty code.
export const NETWORK_ERROR_CODE = "";
