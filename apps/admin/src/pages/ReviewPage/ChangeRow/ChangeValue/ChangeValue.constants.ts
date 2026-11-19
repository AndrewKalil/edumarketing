import type { ComponentType } from "react";

import { BooleanValue } from "./BooleanValue";
import { ValueKind } from "./ChangeValue.types";
import { DateValue } from "./DateValue";
import { EmptyValue } from "./EmptyValue";
import { TextValue } from "./TextValue";
import type { ChangeValueProps } from "./ChangeValue.types";

// Adding a kind (media thumbnail, "moved to position N") is one enum key, one entry here, one rule in getValueKind.
export const VALUE_COMPONENTS: Record<ValueKind, ComponentType<ChangeValueProps>> = {
  [ValueKind.Empty]: EmptyValue,
  [ValueKind.Text]: TextValue,
  [ValueKind.Boolean]: BooleanValue,
  [ValueKind.Date]: DateValue,
};
