import { FormControlLabel, MdEditor } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField , useIsReadOnly } from "~hooks";

import type { MarkdownFieldProps } from "./MarkdownField.types";

export const MarkdownField = (props: MarkdownFieldProps) => {
  const { label, tableName, rowId, field, inputId = field, effectiveValue, isReadOnly, isRequired, placeholder, rows } = props;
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
      <MdEditor
        name={inputId}
        value={value ?? ""}
        error={error}
        isReadonly={isReadOnly || isContextReadOnly}
        placeholder={placeholder}
        rows={rows}
        onChange={onChange}
        onBlur={onBlur}
      />
    </FormControlLabel>
  );
};
