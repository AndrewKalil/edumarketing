import { FormControlLabel, Select } from "@kalortech/shared-components";

import { useIsReadOnly } from "~hooks";
import { GradeField } from "~services";

import { GRADE_DIALOG_COPY } from "../../GradesSection.constants";
import { useGradeDivisionField } from "./GradeDivisionField.hooks";
import type { GradeDivisionFieldProps } from "./GradeDivisionField.types";

// The division the grade belongs to, chosen from the tree. Changing it moves the grade to that group.
export const GradeDivisionField = (props: GradeDivisionFieldProps) => {
  const { grade, divisionOptions } = props;
  const isReadOnly = useIsReadOnly();
  const { onChangeHandler } = useGradeDivisionField(props);

  return (
    <FormControlLabel label={GRADE_DIALOG_COPY.divisionLabel} name={GradeField.DivisionId} layout="vertical">
      <Select<string | null>
        id={GradeField.DivisionId}
        name={GradeField.DivisionId}
        value={grade.divisionId}
        options={divisionOptions}
        isReadonly={isReadOnly}
        onChange={onChangeHandler}
      />
    </FormControlLabel>
  );
};
