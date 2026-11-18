import { DraftErrorCode, getDraftErrorCode } from "@edumarketing/domain";

import { DraftRpcError } from "~services";

import { FailureKind, INVALID_VALUE_CODES, RejectionReason } from "./SaveQueue.constants";
import type { ClassifiedFailure, QueueEntry, StoredQueueEntry } from "./SaveQueue.types";

export const classifyFailure = (error: unknown): ClassifiedFailure => {
  if (!(error instanceof DraftRpcError)) return { kind: FailureKind.Other };
  if (error.isNetworkError) return { kind: FailureKind.Network };

  const draftCode = getDraftErrorCode(error);
  if (draftCode === DraftErrorCode.Locked) {
    return { kind: FailureKind.Rejected, reason: RejectionReason.Locked };
  }
  if (draftCode === DraftErrorCode.Forbidden) {
    return { kind: FailureKind.Rejected, reason: RejectionReason.Forbidden };
  }
  if (INVALID_VALUE_CODES.includes(error.code)) {
    return { kind: FailureKind.Rejected, reason: RejectionReason.Invalid };
  }
  return { kind: FailureKind.Other };
};

export const toStoredEntry = (entry: QueueEntry): StoredQueueEntry => ({
  id: entry.id,
  changes: entry.changes,
  isBatch: entry.isBatch,
  draftId: entry.draftId,
  createdAt: entry.createdAt,
});

export const readStoredEntries = (storageKey: string): StoredQueueEntry[] => {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StoredQueueEntry[]) : [];
  } catch {
    return [];
  }
};

export const writeStoredEntries = (storageKey: string, entries: QueueEntry[]): void => {
  try {
    if (entries.length === 0) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, JSON.stringify(entries.map(toStoredEntry)));
  } catch {
    // Storage can be blocked or full: the in-memory queue still works.
  }
};

export const isSameFieldUpdate = (a: QueueEntry, b: QueueEntry): boolean => {
  if (a.isBatch || b.isBatch) return false;
  const [first] = a.changes;
  const [second] = b.changes;
  return (
    first.op === second.op &&
    first.tableName === second.tableName &&
    first.rowId === second.rowId &&
    first.field === second.field &&
    first.field !== null
  );
};
