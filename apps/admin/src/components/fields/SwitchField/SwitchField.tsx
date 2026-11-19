import { FormControlLabel, Switch } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { useIsReadOnly } from "~providers";

import type { SwitchFieldProps } from "./SwitchField.types";

export const SwitchField = (props: SwitchFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange } = useAutosaveField<boolean>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired} layout="vertical">
      <Switch id={field} name={field} value={value} error={error} isReadonly={isReadOnly || isContextReadOnly} onChange={onChange} />
    </FormControlLabel>
  );
};
