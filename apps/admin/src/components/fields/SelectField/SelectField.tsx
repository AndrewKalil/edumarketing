import { FormControlLabel, Select } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { useIsReadOnly } from "~providers";

import type { SelectFieldProps } from "./SelectField.types";

export const SelectField = <TValue extends string | number>(props: SelectFieldProps<TValue>) => {
  const { label, tableName, rowId, field, effectiveValue, options, isReadOnly, isRequired, placeholder } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange } = useAutosaveField<TValue | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired} layout="vertical">
      <Select<TValue | null>
        id={field}
        name={field}
        value={value}
        options={options}
        error={error}
        isReadonly={isReadOnly || isContextReadOnly}
        placeholder={placeholder}
        onChange={onChange}
      />
    </FormControlLabel>
  );
};
