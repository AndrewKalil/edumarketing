import { ChangeOp, FIELD_LABELS, formatValue, humanizeField, toCamelCase } from "@edumarketing/domain";
import type { DraftChange } from "@edumarketing/domain";

import { getChangeRowLabel } from "~utils";

import { CONFLICT_OP_LABELS, CONFLICT_ROW_GONE_COPY } from "./ConflictsPage.constants";
import type { ConflictItem, ToConflictItemsOptions } from "./ConflictsPage.types";

const capitalize = (text: string): string => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

const getConflictKey = (change: DraftChange): string =>
  [change.tableName, change.rowId, change.field ?? "", change.op].join(":");

const getFieldLabel = (change: DraftChange): string => {
  if (change.op !== `${ChangeOp.Update}` || change.field === null) return CONFLICT_OP_LABELS[change.op as ChangeOp];
  const field = toCamelCase(change.field);
  return capitalize(FIELD_LABELS[field] ?? humanizeField(field));
};

// One item per field and row: the latest clashing change stands for all of them.
export const toConflictItems = (options: ToConflictItemsOptions): ConflictItem[] => {
  const { changes, liveRows, rowNames } = options;
  const latestByKey = new Map<string, DraftChange>();
  changes.forEach((change) => {
    const current = latestByKey.get(getConflictKey(change));
    if (!current || change.seq > current.seq) latestByKey.set(getConflictKey(change), change);
  });

  return [...latestByKey.entries()]
    .sort(([, first], [, second]) => first.seq - second.seq)
    .map(([key, change]) => {
      const liveRow = liveRows[`${change.tableName}:${change.rowId}`] ?? null;
      const isRowGone = liveRow === null;
      const hasField = change.field !== null;
      const publishedValue = isRowGone || !hasField ? null : (liveRow[toCamelCase(change.field ?? "")] ?? null);
      return {
        key,
        changeId: change.id,
        rowLabel: getChangeRowLabel({
          tableName: change.tableName,
          changes: changes.filter((candidate) => candidate.rowId === change.rowId),
          liveName: rowNames[`${change.tableName}:${change.rowId}`] ?? null,
        }),
        fieldLabel: getFieldLabel(change),
        publishedValue: isRowGone ? CONFLICT_ROW_GONE_COPY : formatValue(publishedValue),
        draftValue: hasField ? formatValue(change.newValue) : CONFLICT_OP_LABELS[change.op as ChangeOp],
        isRowGone,
      };
    });
};
