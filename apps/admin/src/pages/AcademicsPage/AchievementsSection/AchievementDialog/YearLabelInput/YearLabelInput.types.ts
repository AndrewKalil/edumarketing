export interface YearLabelInputProps {
  inputId: string;
  value: string;
  error?: string;
  isReadOnly: boolean;
  // Labels worth offering, current year first, newest after.
  suggestions: string[];
  onChange: (event: { target: { value: string } }) => void;
  onBlur: () => void;
  onPick: (label: string) => void;
}
