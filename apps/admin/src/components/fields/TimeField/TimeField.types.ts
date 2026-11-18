import type { AutosaveFieldBaseProps } from "../fields.types";

export interface TimeFieldProps extends AutosaveFieldBaseProps {
  // 24-hour time, HH:mm.
  effectiveValue: string | null;
}
