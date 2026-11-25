import { Input } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField, useIsReadOnly } from "~hooks";
import { HONOURS_TABLE } from "~services";

import { getHonourInputId } from "../AthleticsPage.utils";
import type { HonourTextInputProps } from "./HonourTextInput.types";

// An inline honour field: no visible label, because the row's place in its year says what it is. It autosaves on blur.
export const HonourTextInput = (props: HonourTextInputProps) => {
  const { honourId, field, effectiveValue, label, placeholder, className } = props;
  const isReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur } = useAutosaveField<string>({
    tableName: HONOURS_TABLE,
    rowId: honourId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
  });
  const inputId = getHonourInputId(honourId, field);

  return (
    <div className={className}>
      <Input
        id={inputId}
        name={inputId}
        aria-label={label}
        value={value}
        error={error}
        isReadOnly={isReadOnly}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  );
};
