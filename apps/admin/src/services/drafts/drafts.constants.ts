import { ChangeOp, DraftStatus } from "@edumarketing/domain";
import type { Database } from "@edumarketing/backend/types";

export const DRAFTS_TABLE = "drafts";
export const DRAFT_CHANGES_TABLE = "draft_changes";

export enum DraftRpc {
  RecordChange = "record_change",
  RecordChanges = "record_changes",
  GetLockStatus = "get_lock_status",
  AcquireLock = "acquire_lock",
  ReleaseLock = "release_lock",
  TakeOverLock = "take_over_lock",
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

// The statuses in which a draft still belongs to its owner (matches the unique index).
export const OWNER_DRAFT_STATUSES: `${DraftStatus}`[] = [
  `${DraftStatus.Open}`,
  `${DraftStatus.Submitted}`,
  `${DraftStatus.Conflicted}`,
];
