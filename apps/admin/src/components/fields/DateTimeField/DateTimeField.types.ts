import type { AutosaveFieldBaseProps } from "../fields.types";

export interface DateTimeFieldProps extends AutosaveFieldBaseProps {
  // ISO timestamp (UTC), as stored in timestamptz columns.
  effectiveValue: string | null;
}
