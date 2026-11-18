import { useCallback } from "react";
import { ChangeOp } from "@edumarketing/domain";

import { useDraftStatus } from "~providers";
import { toSnakeCaseKeys } from "~services";

import type { CreateRowOptions, RowTarget } from "./useAutosaveRow.types";

// Row-level changes: the row id is made in the browser so the overlay can show it before the save lands.
export const useAutosaveRow = () => {
  const { enqueue } = useDraftStatus();

  const recordRowOp = useCallback(
    (op: ChangeOp, target: RowTarget) => {
      enqueue({
        changes: [{ op, tableName: target.tableName, rowId: target.rowId, field: null, value: null }],
      });
    },
    [enqueue],
  );

  const createRow = useCallback(
    (options: CreateRowOptions): string => {
      const { tableName, initialValues } = options;
      const rowId = crypto.randomUUID();
      enqueue({
        changes: [
          { op: ChangeOp.Create, tableName, rowId, field: null, value: toSnakeCaseKeys(initialValues) },
        ],
      });
      return rowId;
    },
    [enqueue],
  );

  const archiveRow = useCallback((target: RowTarget) => recordRowOp(ChangeOp.Archive, target), [recordRowOp]);
  const restoreRow = useCallback((target: RowTarget) => recordRowOp(ChangeOp.Restore, target), [recordRowOp]);
  const deleteRow = useCallback((target: RowTarget) => recordRowOp(ChangeOp.Delete, target), [recordRowOp]);

  return { createRow, archiveRow, restoreRow, deleteRow };
};
