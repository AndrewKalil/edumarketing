import type { ChangeGroup } from "@edumarketing/domain";

import { getChangeRowLabel } from "~utils";

export const getChangeGroupTitle = (group: ChangeGroup, rowNames: Record<string, string>): string =>
  getChangeRowLabel({
    tableName: group.tableName,
    changes: group.changes,
    liveName: rowNames[`${group.tableName}:${group.rowId}`] ?? null,
  });
