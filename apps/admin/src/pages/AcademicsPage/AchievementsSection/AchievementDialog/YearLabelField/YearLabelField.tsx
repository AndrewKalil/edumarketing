import { FormControlLabel, Input } from "@kalortech/shared-components";

import { YEAR_LABEL_FIELD_COPY } from "../AchievementDialog.constants";
import { YearSuggestionChip } from "../YearSuggestionChip";
import { useYearLabelField } from "./YearLabelField.hooks";
import type { YearLabelFieldProps } from "./YearLabelField.types";

// A year label typed freely, with the labels already in use one tap away. No school year is ever created.
export const YearLabelField = (props: YearLabelFieldProps) => {
  const { achievement, suggestions } = props;
  const { value, error, isReadOnly, onChange, onBlur, onPickHandler } = useYearLabelField(props);
  const inputId = `achievement-${achievement.id}-year-label`;

  return (
    <div className="flex flex-col gap-2">
      <FormControlLabel label={YEAR_LABEL_FIELD_COPY.label} name={inputId} required layout="vertical">
        <Input
          id={inputId}
          name={inputId}
          value={value}
          error={error}
          isReadOnly={isReadOnly}
          placeholder={YEAR_LABEL_FIELD_COPY.placeholder}
          onChange={onChange}
          onBlur={onBlur}
        />
      </FormControlLabel>
      <span className="text-sm text-[color:var(--color-muted)]">{YEAR_LABEL_FIELD_COPY.helper}</span>
      {!isReadOnly && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label={YEAR_LABEL_FIELD_COPY.suggestionsLabel}>
          {suggestions.map((label) => (
            <YearSuggestionChip key={label} label={label} isSelected={label === value} onPick={onPickHandler} />
          ))}
        </div>
      )}
    </div>
  );
};
