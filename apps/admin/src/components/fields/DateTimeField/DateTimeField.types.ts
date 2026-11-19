import type { AutosaveFieldBaseProps } from "../fields.types";

export interface DateTimeFieldProps extends AutosaveFieldBaseProps {
  // ISO timestamp (UTC), as stored in timestamptz columns.
  effectiveValue: string | null;
  // Pick a day only: the value saved is midnight of that day in the school's time zone (all-day events).
  isDateOnly?: boolean;
  // A message from the screen (for example "The end must be after the start"), shown when the field has none.
  warning?: string;
}

// What the date pickers hand to their change handler, and what the autosave hook expects back.
export interface PickerChange {
  target: { value: string | null };
}
