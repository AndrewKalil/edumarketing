import { VALUE_COMPONENTS } from "./ChangeValue.constants";
import { getValueKind } from "./ChangeValue.utils";
import type { ChangeValueProps } from "./ChangeValue.types";

// Renders one side of old → new by the kind of value it holds.
export const ChangeValue = (props: ChangeValueProps) => {
  const { value, field, rowNames } = props;
  const Renderer = VALUE_COMPONENTS[getValueKind(value, field)];

  return <Renderer value={value} field={field} rowNames={rowNames} />;
};
