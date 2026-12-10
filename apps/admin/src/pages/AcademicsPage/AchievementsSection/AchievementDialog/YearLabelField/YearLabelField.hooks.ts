import { useCallback } from "react";
import { normaliseYearLabel } from "@edumarketing/domain";

import { AutosaveMode, useAutosaveField, useIsReadOnly } from "~hooks";
import { ACHIEVEMENTS_TABLE, AchievementField } from "~services";

import { YEAR_LABEL_FIELD_COPY } from "../AchievementDialog.constants";
import type { YearLabelFieldProps } from "./YearLabelField.types";

const validateYearLabel = (value: string): string | null => (value === "" ? YEAR_LABEL_FIELD_COPY.required : null);

// The label is free text: it is tidied (en dash, trimmed) and saved on blur, or at once when a suggestion is picked.
export const useYearLabelField = (props: YearLabelFieldProps) => {
  const { achievement } = props;
  const isReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur, onCommit } = useAutosaveField<string>({
    tableName: ACHIEVEMENTS_TABLE,
    rowId: achievement.id,
    field: AchievementField.YearLabel,
    effectiveValue: achievement.yearLabel,
    mode: AutosaveMode.Blur,
    normalize: normaliseYearLabel,
    validate: validateYearLabel,
  });

  // Picking a chip is a finished edit: save it now.
  const onPickHandler = useCallback((label: string) => onCommit(label), [onCommit]);

  return { value, error, isReadOnly, onChange, onBlur, onPickHandler };
};
