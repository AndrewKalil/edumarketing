import { useCallback, useMemo } from "react";
import { ChangeOp, getDivisionDescendantIds } from "@edumarketing/domain";
import type { ChangeEvent } from "react";

import { useDraftStatus } from "~providers";
import { DIVISIONS_TABLE } from "~services";

import { DIVISION_DIALOG_COPY, NO_VALUE } from "../../DivisionsSection.constants";
import { getMoveUpdates } from "../../DivisionsSection.utils";
import type { DivisionParentFieldProps } from "./DivisionParentField.types";

// "Sits under": a division never sits under itself or anything below it. Moving writes the parent and
// the new place among its siblings together.
export const useDivisionParentField = (props: DivisionParentFieldProps) => {
  const { division, divisions, divisionOptions } = props;
  const { enqueue } = useDraftStatus();

  const options = useMemo(() => {
    const excludedIds = getDivisionDescendantIds(divisions, division.id);
    return [
      { value: NO_VALUE, label: DIVISION_DIALOG_COPY.parentNone },
      ...divisionOptions.filter((option) => !excludedIds.has(option.value)),
    ];
  }, [divisions, division.id, divisionOptions]);

  const onChangeHandler = useCallback(
    (event: ChangeEvent<{ value: string | null }>) => {
      const { value } = event.target;
      const parentId = value === NO_VALUE ? null : value;
      if (parentId === division.parentId) return;
      enqueue({
        changes: getMoveUpdates({ divisions, division, parentId }).map((update) => ({
          op: ChangeOp.Update,
          tableName: DIVISIONS_TABLE,
          rowId: update.id,
          field: update.field,
          value: update.value,
        })),
      });
    },
    [divisions, division, enqueue],
  );

  return { options, value: division.parentId ?? NO_VALUE, onChangeHandler };
};
