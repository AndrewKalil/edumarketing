import type { DraftChangeInput } from "~services";

import type { SaveStatusState } from "../DraftProvider.constants";
import type { FailureKind, RejectionReason } from "./SaveQueue.constants";

export interface QueueEntry {
  id: string;
  changes: DraftChangeInput[];
  // A batch goes to record_changes (atomic); a single change to record_change.
  isBatch: boolean;
  // The open draft the entry was written against; null when none existed yet.
  draftId: string | null;
  createdAt: string;
  onRejected?: (reason: RejectionReason, error: Error) => void;
}

export type StoredQueueEntry = Omit<QueueEntry, "onRejected">;

export interface EnqueueOptions {
  changes: DraftChangeInput[];
  isBatch?: boolean;
  draftId: string | null;
  onRejected?: QueueEntry["onRejected"];
}

export interface SaveQueueSnapshot {
  status: SaveStatusState;
  // Waiting + just-sent entries not yet visible in the server read: they feed the overlay.
  overlayEntries: QueueEntry[];
  notice: string | null;
}

export interface SaveQueueOptions {
  storageKey: string;
  execute: (entry: QueueEntry) => Promise<void>;
  // Resolves once the server read reflects the sent entries.
  onSettled: () => Promise<void>;
  onRejected: (reason: RejectionReason, error: Error) => void;
}

export type ClassifiedFailure =
  | { kind: FailureKind.Network }
  | { kind: FailureKind.Other }
  | { kind: FailureKind.Rejected; reason: RejectionReason };

export interface RejectOptions {
  head: QueueEntry;
  reason: RejectionReason;
  error: Error;
}
