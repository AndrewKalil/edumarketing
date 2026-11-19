import { DateTimePicker, FormControlLabel } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { useIsReadOnly } from "~providers";

import type { DateTimeFieldProps } from "./DateTimeField.types";

// A date and time saved on every change. The picker works in the browser's time zone.
export const DateTimeField = (props: DateTimeFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired}>
      <DateTimePicker
        id={field}
        name={field}
        value={value}
        error={error}
        isReadonly={isReadOnly || isContextReadOnly}
        onChange={onChange}
      />
    </FormControlLabel>
  );
};
