import type { AutosaveFieldBaseProps } from "../fields.types";

export interface TextAreaFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
  rows?: number;
}
