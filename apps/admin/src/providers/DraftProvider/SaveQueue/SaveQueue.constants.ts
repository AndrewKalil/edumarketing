export const SAVE_RETRY_DELAYS_MS = [1000, 3000, 9000];
export const OFFLINE_PROBE_MS = 10000;

export enum RejectionReason {
  Locked = "locked",
  Forbidden = "forbidden",
  Invalid = "invalid",
}

export enum FailureKind {
  Network = "network",
  Rejected = "rejected",
  Other = "other",
}

// Postgres refusals that retrying cannot fix: invalid text representation, bad datetime, numeric out of
// range, datetime overflow, and invalid parameter value (record_change refuses a delete of a live row).
export const INVALID_VALUE_CODES = ["22P02", "22007", "22003", "22008", "22023"];

export const REPLAY_DISCARDED_NOTICE =
  "Some offline edits were skipped because the draft changed in the meantime.";
