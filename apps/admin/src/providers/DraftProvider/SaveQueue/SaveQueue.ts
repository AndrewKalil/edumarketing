import { SaveStatusState } from "../DraftProvider.constants";
import {
  FailureKind,
  OFFLINE_PROBE_MS,
  REPLAY_DISCARDED_NOTICE,
  RejectionReason,
  SAVE_RETRY_DELAYS_MS,
} from "./SaveQueue.constants";
import {
  classifyFailure,
  isSameFieldUpdate,
  readStoredEntries,
  writeStoredEntries,
} from "./SaveQueue.utils";
import type {
  EnqueueOptions,
  QueueEntry,
  RejectOptions,
  SaveQueueOptions,
  SaveQueueSnapshot,
} from "./SaveQueue.types";

const wait = (milliseconds: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });

// One FIFO per school: a create always reaches the server before the edits that follow it, so the
// server's seq numbers and dependency links match what the user did. Plain class, owned by DraftProvider.
export class SaveQueue {
  private entries: QueueEntry[] = [];
  // Sent and accepted, but the server read does not show them yet. Kept for the overlay only.
  private settled: QueueEntry[] = [];
  private status = SaveStatusState.Idle;
  private notice: string | null = null;
  private inFlightId: string | null = null;
  private isRunning = false;
  private isActive = false;
  private entryCounter = 0;
  private retryResolver: (() => void) | null = null;
  private listeners = new Set<() => void>();
  private snapshot: SaveQueueSnapshot;

  private readonly options: SaveQueueOptions;

  constructor(options: SaveQueueOptions) {
    this.options = options;
    this.snapshot = this.buildSnapshot();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): SaveQueueSnapshot => this.snapshot;

  activate = (): void => {
    this.isActive = true;
    void this.run();
  };

  dispose = (): void => {
    this.isActive = false;
    this.retryResolver?.();
  };

  enqueue = (options: EnqueueOptions): void => {
    const { changes, isBatch = false, draftId, onRejected } = options;
    this.entryCounter += 1;
    const entry: QueueEntry = {
      id: `queued-${Date.now()}-${this.entryCounter}`,
      changes,
      isBatch,
      draftId,
      createdAt: new Date().toISOString(),
      onRejected,
    };

    // Latest value wins for a field still waiting its turn (never the entry already in flight).
    const existingIndex = this.entries.findIndex(
      (queued) => queued.id !== this.inFlightId && isSameFieldUpdate(queued, entry),
    );
    if (existingIndex >= 0) {
      this.entries[existingIndex] = { ...entry, id: this.entries[existingIndex].id };
    } else {
      this.entries.push(entry);
    }

    this.persist();
    this.emit();
    void this.run();
  };

  // Entries written against a draft that is no longer the open one are dropped: replaying them
  // onto a newer base could overwrite someone else's published work.
  restore = (currentDraftId: string | null): void => {
    const stored = readStoredEntries(this.options.storageKey);
    if (stored.length === 0) return;

    const replayable = stored.filter(
      (entry) => entry.draftId === null || entry.draftId === currentDraftId,
    );
    if (replayable.length < stored.length) this.notice = REPLAY_DISCARDED_NOTICE;
    this.entries = [...replayable, ...this.entries];
    this.persist();
    this.emit();
    void this.run();
  };

  retry = (): void => {
    if (this.retryResolver) this.retryResolver();
    else void this.run();
  };

  dismissNotice = (): void => {
    this.notice = null;
    this.emit();
  };

  private async run(): Promise<void> {
    if (this.isRunning || !this.isActive) return;
    this.isRunning = true;
    let hasSucceeded = false;
    let attempt = 0;

    try {
      while (this.entries.length > 0 && this.isActive) {
        const head = this.entries[0];

        if (typeof navigator !== "undefined" && !navigator.onLine) {
          this.setStatus(SaveStatusState.Offline);
          await this.waitForConnection();
          continue;
        }

        this.setStatus(SaveStatusState.Saving);
        this.inFlightId = head.id;
        try {
          await this.options.execute(head);
        } catch (error) {
          this.inFlightId = null;
          const failure = classifyFailure(error);
          const failedError = error instanceof Error ? error : new Error(String(error));

          if (failure.kind === FailureKind.Network) {
            this.setStatus(SaveStatusState.Offline);
            await this.waitForConnection();
            continue;
          }
          if (failure.kind === FailureKind.Rejected) {
            this.reject({ head, reason: failure.reason, error: failedError });
            attempt = 0;
            continue;
          }
          if (attempt < SAVE_RETRY_DELAYS_MS.length) {
            await wait(SAVE_RETRY_DELAYS_MS[attempt]);
            attempt += 1;
            continue;
          }
          this.setStatus(SaveStatusState.Error);
          await this.waitForRetry();
          attempt = 0;
          continue;
        }

        this.inFlightId = null;
        attempt = 0;
        hasSucceeded = true;
        this.entries = this.entries.slice(1);
        this.settled = [...this.settled, head];
        this.persist();
        this.emit();
      }

      if (this.entries.length === 0 && this.isActive) {
        this.setStatus(hasSucceeded ? SaveStatusState.Saved : SaveStatusState.Idle);
        if (this.settled.length > 0) {
          await this.options.onSettled();
          this.settled = [];
          this.emit();
        }
      }
    } finally {
      this.inFlightId = null;
      this.isRunning = false;
    }

    // An entry added while the last save was settling (refreshing the draft) was ignored because `isRunning`
    // was still true. Without this it waits for the next edit, and a file link that arrives right after a create is lost.
    if (this.entries.length > 0 && this.isActive) void this.run();
  }

  // Locked: the school is closed to this user, so every waiting entry fails the same way.
  // Forbidden / invalid: only the offending entry is dropped.
  private reject(options: RejectOptions): void {
    const { head, reason, error } = options;
    const isLocked = reason === RejectionReason.Locked;
    const rejected = isLocked ? this.entries : [head];
    this.entries = isLocked ? [] : this.entries.slice(1);
    this.persist();
    rejected.forEach((entry) => entry.onRejected?.(reason, error));
    this.options.onRejected(reason, error);
    this.emit();
  }

  private waitForConnection(): Promise<void> {
    return new Promise<void>((resolve) => {
      const done = () => {
        window.removeEventListener("online", done);
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(done, OFFLINE_PROBE_MS);
      window.addEventListener("online", done);
      this.retryResolver = done;
    }).finally(() => {
      this.retryResolver = null;
    });
  }

  private waitForRetry(): Promise<void> {
    return new Promise<void>((resolve) => {
      this.retryResolver = resolve;
    }).finally(() => {
      this.retryResolver = null;
    });
  }

  private setStatus(status: SaveStatusState): void {
    if (this.status === status) return;
    this.status = status;
    this.emit();
  }

  private persist(): void {
    writeStoredEntries(this.options.storageKey, this.entries);
  }

  private buildSnapshot(): SaveQueueSnapshot {
    return {
      status: this.status,
      overlayEntries: [...this.settled, ...this.entries],
      notice: this.notice,
    };
  }

  private emit(): void {
    this.snapshot = this.buildSnapshot();
    this.listeners.forEach((listener) => listener());
  }
}
