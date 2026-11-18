import { ChangeState } from "@edumarketing/domain";
import type { DraftChange } from "@edumarketing/domain";

import { camelizeJson, recordChange, recordChanges } from "~services";

import { SaveStatusState } from "./DraftProvider.constants";
import type { ToSyntheticChangesOptions } from "./DraftProvider.types";
import type { QueueEntry, SaveQueueSnapshot } from "./SaveQueue";

export const EMPTY_SNAPSHOT: SaveQueueSnapshot = {
  status: SaveStatusState.Idle,
  overlayEntries: [],
  notice: null,
};

export const subscribeNothing = (): (() => void) => () => undefined;

export const getEmptySnapshot = (): SaveQueueSnapshot => EMPTY_SNAPSHOT;

export const executeQueueEntry = async (schoolId: string, entry: QueueEntry): Promise<void> => {
  if (entry.isBatch) {
    await recordChanges({ schoolId, changes: entry.changes });
    return;
  }
  await recordChange({ schoolId, change: entry.changes[0] });
};

// Queued values are DB-shaped; the overlay expects what executeQuery would have returned (camelized).
export const toSyntheticChanges = (options: ToSyntheticChangesOptions): DraftChange[] => {
  const { entries, schoolId, userId, baseSeq } = options;
  return entries
    .flatMap((entry) => entry.changes.map((change) => ({ entry, change })))
    .map(({ entry, change }, index) => ({
      id: `${entry.id}-${index}`,
      draftId: "queued",
      schoolId,
      seq: baseSeq + index + 1,
      op: change.op,
      tableName: change.tableName,
      rowId: change.rowId,
      field: change.field,
      oldValue: null,
      baseValue: null,
      newValue: camelizeJson(change.value),
      state: `${ChangeState.Pending}` as const,
      publishedIn: null,
      createdBy: userId,
      createdAt: entry.createdAt,
    }));
};
