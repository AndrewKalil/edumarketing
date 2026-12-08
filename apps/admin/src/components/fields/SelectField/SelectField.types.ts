import type { SelectProps } from "@kalortech/shared-components";

import type { AutosaveFieldBaseProps } from "../fields.types";

export interface SelectFieldProps<TValue extends string | number> extends AutosaveFieldBaseProps {
  effectiveValue: TValue | null;
  options: SelectProps<TValue | null>["options"];
  placeholder?: string;
  // Makes the compared and sent value canonical, e.g. a "None" option ("") stored as null.
  normalize?: (value: TValue | null) => TValue | null;
}
