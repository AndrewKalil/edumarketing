import type { ChangeGroup } from "@edumarketing/domain";

import { getChangeRowLabel, isBrandColourChange } from "~utils";

export const getChangeGroupTitle = (group: ChangeGroup, rowNames: Record<string, string>): string =>
  getChangeRowLabel({
    tableName: group.tableName,
    changes: group.changes,
    liveName: rowNames[`${group.tableName}:${group.rowId}`] ?? null,
  });

export const splitBrandColourChanges = (group: ChangeGroup) => ({
  colourChanges: group.changes.filter(isBrandColourChange),
  otherChanges: group.changes.filter((change) => !isBrandColourChange(change)),
});
