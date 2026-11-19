import { ChangeOp, FIELD_LABELS, humanizeField, toCamelCase } from "@edumarketing/domain";
import type { DraftChange } from "@edumarketing/domain";

import { CHANGE_OP_LABELS } from "./ChangeRow.constants";

const capitalize = (text: string): string => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

// "Motto" for an update of motto; "Created" / "Archived" ... for the other operations.
export const getFieldLabel = (change: DraftChange): string => {
  if (change.op === `${ChangeOp.Update}` && change.field !== null) {
    const field = toCamelCase(change.field);
    return capitalize(FIELD_LABELS[field] ?? humanizeField(field));
  }
  return CHANGE_OP_LABELS[change.op as ChangeOp];
};
