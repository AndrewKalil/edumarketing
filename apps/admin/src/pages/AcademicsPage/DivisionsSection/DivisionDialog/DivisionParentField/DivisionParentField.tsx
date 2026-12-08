import { FormControlLabel, Select } from "@kalortech/shared-components";

import { useIsReadOnly } from "~hooks";
import { DivisionField } from "~services";

import { DIVISION_DIALOG_COPY } from "../../DivisionsSection.constants";
import { useDivisionParentField } from "./DivisionParentField.hooks";
import type { DivisionParentFieldProps } from "./DivisionParentField.types";

export const DivisionParentField = (props: DivisionParentFieldProps) => {
  const isReadOnly = useIsReadOnly();
  const { options, value, onChangeHandler } = useDivisionParentField(props);

  return (
    <FormControlLabel label={DIVISION_DIALOG_COPY.parentLabel} name={DivisionField.ParentId} layout="vertical">
      <Select<string | null>
        id={DivisionField.ParentId}
        name={DivisionField.ParentId}
        value={value}
        options={options}
        isReadonly={isReadOnly}
        onChange={onChangeHandler}
      />
    </FormControlLabel>
  );
};
