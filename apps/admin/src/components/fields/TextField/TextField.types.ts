import type { AutosaveFieldBaseProps, DetailContext } from "../fields.types";

export interface TextFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
  // Only list rows pass it.
  detailContext?: DetailContext;
  maxLength?: number;
}
