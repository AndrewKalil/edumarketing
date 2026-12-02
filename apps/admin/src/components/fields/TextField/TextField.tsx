import { FormControlLabel, Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField , useIsReadOnly } from "~hooks";

import type { TextFieldProps } from "./TextField.types";

export const TextField = (props: TextFieldProps) => {
  const { label, tableName, rowId, field, inputId = field, effectiveValue, isReadOnly, isRequired, placeholder, maxLength } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
  });

  return (
    <FormControlLabel label={label} name={inputId} required={isRequired} layout="vertical">
      <Input
        id={inputId}
        name={inputId}
        value={value ?? ""}
        error={error}
        isReadOnly={isReadOnly || isContextReadOnly}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={onChange}
        onBlur={onBlur}
      />
    </FormControlLabel>
  );
};
