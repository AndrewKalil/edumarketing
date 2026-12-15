import type { AutosaveFieldBaseProps, DetailContext } from "../fields.types";

export interface TextFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
  // Only list rows pass it.
  detailContext?: DetailContext;
  maxLength?: number;
  // Soft check run on blur; a returned message blocks the save and shows under the input.
  validate?: (value: string | null) => string | null;
  // A muted line under the input.
  helpText?: string;
}
