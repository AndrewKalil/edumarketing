import { FormControlLabel, TimePicker } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField } from "~hooks";

import { validateTime } from "./TimeField.utils";
import type { TimeFieldProps } from "./TimeField.types";

export const TimeField = (props: TimeFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired } = props;
  const { value, error, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
    validate: validateTime,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired}>
      <TimePicker name={field} value={value} error={error} isReadonly={isReadOnly} onChange={onChange} />
    </FormControlLabel>
  );
};
