import { FormControlLabel, Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField } from "~hooks";

import type { TextAreaFieldProps } from "./TextAreaField.types";

export const TextAreaField = (props: TextAreaFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired, placeholder, rows } = props;
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired}>
      <Input.TextArea
        name={field}
        value={value ?? ""}
        error={error}
        isReadOnly={isReadOnly}
        placeholder={placeholder}
        rows={rows}
        onChange={onChange}
        onBlur={onBlur}
      />
    </FormControlLabel>
  );
};
