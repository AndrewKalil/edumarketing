import { Input } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField, useIsReadOnly } from "~hooks";
import { UNIFORM_GROUPS_TABLE, UniformGroupField } from "~services";

import { UNIFORM_GROUP_CARD_COPY } from "../../UniformsPage.constants";
import { getUniformInputId } from "../../UniformsPage.utils";
import type { UniformGroupNameInputProps } from "./UniformGroupNameInput.types";

// The group's name, edited in the card header. Saves into my draft when it loses focus.
export const UniformGroupNameInput = (props: UniformGroupNameInputProps) => {
  const { group } = props;
  const { id, label } = group;
  const isContextReadOnly = useIsReadOnly();
  const inputId = getUniformInputId(id, UniformGroupField.Label);
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName: UNIFORM_GROUPS_TABLE,
    rowId: id,
    field: UniformGroupField.Label,
    effectiveValue: label,
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
  });

  return (
    <Input
      id={inputId}
      name={inputId}
      aria-label={UNIFORM_GROUP_CARD_COPY.labelLabel}
      className="min-w-0 max-w-md flex-1"
      value={value ?? ""}
      error={error}
      isReadOnly={isContextReadOnly}
      placeholder={UNIFORM_GROUP_CARD_COPY.namePlaceholder}
      onChange={onChange}
      onBlur={onBlur}
    />
  );
};
