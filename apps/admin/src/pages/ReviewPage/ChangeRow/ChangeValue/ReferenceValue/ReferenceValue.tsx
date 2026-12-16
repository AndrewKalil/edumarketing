import { REFERENCE_VALUE_TABLES } from "../ChangeValue.constants";
import { REFERENCE_VALUE_COPY } from "./ReferenceValue.constants";
import type { ChangeValueProps } from "../ChangeValue.types";

// A link to another row (a document, a school year): its name, not its id.
export const ReferenceValue = (props: ChangeValueProps) => {
  const { value, field, rowNames } = props;
  const tableName = field === null ? undefined : REFERENCE_VALUE_TABLES[field];
  const name = tableName === undefined ? undefined : rowNames[`${tableName}:${String(value)}`];

  return <span className="break-words">{name || (REFERENCE_VALUE_COPY.newRow[tableName ?? ""] ?? REFERENCE_VALUE_COPY.unknown)}</span>;
};
