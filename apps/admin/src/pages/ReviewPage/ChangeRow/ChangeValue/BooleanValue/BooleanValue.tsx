import { BOOLEAN_COPY } from "./BooleanValue.constants";
import type { ChangeValueProps } from "../ChangeValue.types";

export const BooleanValue = (props: ChangeValueProps) => {
  const { value } = props;

  return <span>{value === true ? BOOLEAN_COPY.yes : BOOLEAN_COPY.no}</span>;
};
