import type { AutosaveFieldBaseProps } from "../fields.types";

export interface DateFieldProps extends AutosaveFieldBaseProps {
  // ISO date, YYYY-MM-DD.
  effectiveValue: string | null;
}
