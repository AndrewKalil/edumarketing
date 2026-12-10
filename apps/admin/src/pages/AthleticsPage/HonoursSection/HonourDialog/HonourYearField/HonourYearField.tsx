import { YearLabelInput } from "../YearLabelInput";
import { useHonourYearField } from "./HonourYearField.hooks";
import type { HonourYearFieldProps } from "./HonourYearField.types";

// The year of an honour already in the draft: saved on blur, or at once when a suggestion is picked.
export const HonourYearField = (props: HonourYearFieldProps) => {
  const { honour, suggestions } = props;
  const { value, error, isReadOnly, onChange, onBlur, onPickHandler } = useHonourYearField(props);

  return (
    <YearLabelInput
      inputId={`honour-${honour.id}-year-label`}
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
