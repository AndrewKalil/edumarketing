import type { AutosaveFieldBaseProps } from "../fields.types";

export interface TextFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
  maxLength?: number;
}
