import { ChangeOp } from "@edumarketing/domain";
import { equals } from "ramda";

import type { DraftChangeInput } from "~services";

import { SORT_ORDER_FIELD } from "./useAutosaveList.constants";
import type { AutosaveFieldChange, ReorderOptions } from "./useAutosaveList.types";

export const toFieldChangeInputs = (fields: AutosaveFieldChange[]): DraftChangeInput[] =>
  fields
    .filter((field) => !equals(field.value, field.effectiveValue))
    .map((field) => ({
      op: ChangeOp.Update,
      tableName: field.tableName,
      rowId: field.rowId,
      field: field.field,
      value: field.value,
    }));

// Only rows whose position changed get a sort_order update.
export const toReorderChangeInputs = (options: ReorderOptions): DraftChangeInput[] => {
  const { tableName, orderedIds, currentRows } = options;
  const currentById = new Map(currentRows.map((row) => [row.id, row.sortOrder]));

  return orderedIds.flatMap((id, position) =>
    currentById.get(id) === position
      ? []
      : [{ op: ChangeOp.Update, tableName, rowId: id, field: SORT_ORDER_FIELD, value: position }],
  );
};
