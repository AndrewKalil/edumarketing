import { useCallback } from "react";
import { FormControlLabel, MdEditor } from "@kalortech/shared-components";

import { AutosaveMode, emptyToNull, useAutosaveField, useIsReadOnly } from "~hooks";

import { DetailAssist } from "../DetailAssist";
import type { MarkdownFieldProps } from "./MarkdownField.types";

export const MarkdownField = (props: MarkdownFieldProps) => {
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
    rows,
    detailContext,
  } = props;
  const isContextReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
  });

  const onAcceptDetailHandler = useCallback(
    (nextValue: string) => onChange({ target: { value: nextValue } }),
    [onChange],
  );

  return (
    <DetailAssist value={value} context={detailContext} isMarkdown onAccept={onAcceptDetailHandler}>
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
    </DetailAssist>
  );
};
