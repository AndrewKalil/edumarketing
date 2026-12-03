import { ChangeOp, FIELD_LABELS, humanizeField, toCamelCase } from "@edumarketing/domain";
import type { DraftChange, SchoolDetailKey } from "@edumarketing/domain";

import { DETAIL_FIELD_KEYS, isDetailChange } from "~hooks";
import type { DetailUsage } from "~hooks";

import { CHANGE_OP_LABELS, DETAIL_USAGE_COPY, SORT_ORDER_FIELD } from "./ChangeRow.constants";

const capitalize = (text: string): string => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

// "Motto" for an update of motto; "Created" / "Archived" ... for the other operations.
export const getFieldLabel = (change: DraftChange): string => {
  if (change.op === `${ChangeOp.Update}` && change.field !== null) {
    const field = toCamelCase(change.field);
    return capitalize(FIELD_LABELS[field] ?? humanizeField(field));
  }
  return CHANGE_OP_LABELS[change.op as ChangeOp];
};

// For a drag-and-drop reorder: the 1-based position the row moved to; null for any other change.
export const getMovedPosition = (change: DraftChange): number | null =>
  change.op === `${ChangeOp.Update}` && change.field === SORT_ORDER_FIELD && typeof change.newValue === "number"
    ? change.newValue + 1
    : null;

// Where else a changed school detail shows; null for other changes, or when no row links to it.
export const getDetailUsageNote = (
  change: DraftChange,
  detailUsage: Record<SchoolDetailKey, DetailUsage[]>,
): string | null => {
  if (!isDetailChange(change) || change.field === null) return null;
  const usages = detailUsage[DETAIL_FIELD_KEYS[change.field]];
  if (usages.length === 0) return null;
  const total = usages.reduce((sum, usage) => sum + usage.count, 0);
  return DETAIL_USAGE_COPY(total, usages.map((usage) => `${usage.listLabel} (${usage.count})`).join(", "));
};
