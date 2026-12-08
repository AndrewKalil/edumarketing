export interface ScheduleHeadingInputProps {
  tableName: string;
  rowId: string;
  field: string;
  effectiveValue: string;
  ariaLabel: string;
  placeholder: string;
  isReadOnly: boolean;
  shouldFocus?: boolean;
  onFocused?: () => void;
}
