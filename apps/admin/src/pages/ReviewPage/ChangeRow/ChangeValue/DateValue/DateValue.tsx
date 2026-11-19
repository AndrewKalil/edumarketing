import { formatDate } from "@kalortech/shared-logic";

import { toLocalDate } from "../ChangeValue.utils";
import type { ChangeValueProps } from "../ChangeValue.types";

export const DateValue = (props: ChangeValueProps) => {
  const { value } = props;

  return <span>{typeof value === "string" ? formatDate(toLocalDate(value)) : null}</span>;
};
