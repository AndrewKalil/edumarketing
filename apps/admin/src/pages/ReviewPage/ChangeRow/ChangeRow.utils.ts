import { ChangeOp, FIELD_LABELS, humanizeField, toCamelCase } from "@edumarketing/domain";
import type { DraftChange } from "@edumarketing/domain";

import { CHANGE_OP_LABELS, SORT_ORDER_FIELD } from "./ChangeRow.constants";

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
