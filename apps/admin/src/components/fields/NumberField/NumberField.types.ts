import type { AutosaveFieldBaseProps } from "../fields.types";

export interface NumberFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: number | null;
  placeholder?: string;
}
