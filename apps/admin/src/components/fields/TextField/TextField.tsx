import { FormControlLabel, Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField } from "~hooks";
import { useIsReadOnly } from "~providers";

import type { TextFieldProps } from "./TextField.types";

export const TextField = (props: TextFieldProps) => {
  const { label, tableName, rowId, field, inputId = field, effectiveValue, isReadOnly, isRequired, placeholder } = props;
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
        onChange={onChange}
        onBlur={onBlur}
      />
    </FormControlLabel>
  );
};
