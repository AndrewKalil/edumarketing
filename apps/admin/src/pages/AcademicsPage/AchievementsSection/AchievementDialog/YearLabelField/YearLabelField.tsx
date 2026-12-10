import { YearLabelInput } from "../YearLabelInput";
import { useYearLabelField } from "./YearLabelField.hooks";
import type { YearLabelFieldProps } from "./YearLabelField.types";

// The year of an achievement already in the draft: saved on blur, or at once when a suggestion is picked.
export const YearLabelField = (props: YearLabelFieldProps) => {
  const { achievement, suggestions } = props;
  const { value, error, isReadOnly, onChange, onBlur, onPickHandler } = useYearLabelField(props);

  return (
    <YearLabelInput
      inputId={`achievement-${achievement.id}-year-label`}
      value={value}
      error={error}
      isReadOnly={isReadOnly}
      suggestions={suggestions}
      onChange={onChange}
      onBlur={onBlur}
      onPick={onPickHandler}
    />
  );
};
