import { FormControlLabel, Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField } from "~hooks";

import { numberToText, textToNumber, validateNumberText } from "./NumberField.utils";
import type { NumberFieldProps } from "./NumberField.types";

export const NumberField = (props: NumberFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired, placeholder } = props;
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
    <FormControlLabel label={label} name={field} required={isRequired}>
      <Input
        name={field}
        type="number"
        value={value ?? ""}
        error={error}
        isReadOnly={isReadOnly}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
      />
    </FormControlLabel>
  );
};
