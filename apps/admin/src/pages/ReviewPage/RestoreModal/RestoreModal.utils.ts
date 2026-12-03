import { describeChange } from "@edumarketing/domain";

import { CHANGE_TABLE_LABELS } from "~constants";
import { isHiddenChange } from "~utils";

import type { GetRestoreLinesOptions, RestoreLines } from "./RestoreModal.types";

export const getRestoreLines = (options: GetRestoreLinesOptions): RestoreLines => {
  const { limit } = options;
  const changes = options.changes.filter((change) => !isHiddenChange(change));
  const labelFor = (tableName: string): string | null => CHANGE_TABLE_LABELS[tableName] ?? null;
  return {
    lines: changes.slice(0, limit).map((change) => describeChange(change, { labelFor })),
    hiddenCount: Math.max(0, changes.length - limit),
  };
};
