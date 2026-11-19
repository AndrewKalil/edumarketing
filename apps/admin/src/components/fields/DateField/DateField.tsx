import { DatePicker, FormControlLabel } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { useIsReadOnly } from "~providers";

import { validateDate } from "./DateField.utils";
import type { DateFieldProps } from "./DateField.types";

export const DateField = (props: DateFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
    validate: validateDate,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired}>
      <DatePicker id={field} name={field} value={value} error={error} isReadonly={isReadOnly || isContextReadOnly} onChange={onChange} />
    </FormControlLabel>
  );
};
