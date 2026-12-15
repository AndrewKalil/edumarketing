import { useCallback } from "react";
import { FormControlLabel, Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField, useIsReadOnly } from "~hooks";

import { DetailAssist } from "../DetailAssist";
import type { TextFieldProps } from "./TextField.types";

export const TextField = (props: TextFieldProps) => {
  const {
    label,
    tableName,
    rowId,
    field,
    inputId = field,
    effectiveValue,
    isReadOnly,
    isRequired,
    placeholder,
    maxLength,
    detailContext,
    validate,
    helpText,
  } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
    validate,
  });

  const onAcceptDetailHandler = useCallback(
    (nextValue: string) => onChange({ target: { value: nextValue } }),
    [onChange],
  );

  return (
    <DetailAssist value={value} context={detailContext} onAccept={onAcceptDetailHandler}>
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
        {helpText && <p className="mt-1 text-sm text-[color:var(--color-muted)]">{helpText}</p>}
      </FormControlLabel>
    </DetailAssist>
  );
};
