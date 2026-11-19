import { FormControlLabel, Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField } from "~hooks";
import { useIsReadOnly } from "~providers";

import { numberToText, textToNumber, validateNumberText } from "./NumberField.utils";
import type { NumberFieldProps } from "./NumberField.types";

export const NumberField = (props: NumberFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired, placeholder } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue: numberToText(effectiveValue),
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
    validate: validateNumberText,
    toJson: textToNumber,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired} layout="vertical">
      <Input
        id={field}
        name={field}
        type="number"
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
