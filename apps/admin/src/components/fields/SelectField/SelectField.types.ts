import type { SelectProps } from "@kalortech/shared-components";

import type { AutosaveFieldBaseProps } from "../fields.types";

export interface SelectFieldProps<TValue extends string | number> extends AutosaveFieldBaseProps {
  effectiveValue: TValue | null;
  options: SelectProps<TValue | null>["options"];
  placeholder?: string;
}
