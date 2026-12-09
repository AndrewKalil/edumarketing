import { useCallback } from "react";
import { ChangeOp } from "@edumarketing/domain";
import type { ChangeEvent } from "react";

import { useDraftStatus } from "~providers";
import { GRADES_TABLE, GradeField } from "~services";

import { getNextGradeSortOrder } from "../../GradesSection.utils";
import type { GradeDivisionFieldProps } from "./GradeDivisionField.types";

// Moving a grade puts it last in its new division: the division and the place are written together.
export const useGradeDivisionField = (props: GradeDivisionFieldProps) => {
  const { grade, grades } = props;
  const { enqueue } = useDraftStatus();

  const onChangeHandler = useCallback(
    (event: ChangeEvent<{ value: string | null }>) => {
      const { value } = event.target;
      if (value === null || value === grade.divisionId) return;
      const others = grades.filter((other) => other.id !== grade.id);
      enqueue({
        changes: [
          { op: ChangeOp.Update, tableName: GRADES_TABLE, rowId: grade.id, field: GradeField.DivisionId, value },
          {
            op: ChangeOp.Update,
            tableName: GRADES_TABLE,
            rowId: grade.id,
            field: GradeField.SortOrder,
            value: getNextGradeSortOrder(others, value),
          },
        ],
      });
    },
    [grade, grades, enqueue],
  );

  return { onChangeHandler };
};
