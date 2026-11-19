import type { JsonValue } from "@edumarketing/domain";

export enum ValueKind {
  Empty = "empty",
  Text = "text",
  Boolean = "boolean",
  Date = "date",
  DateTime = "dateTime",
  Media = "media",
  Reference = "reference",
}

export interface ChangeValueProps {
  value: JsonValue | null;
  // The column this value belongs to; media and reference columns render by what they point at.
  field: string | null;
  // Live names of rows, keyed `${tableName}:${rowId}`.
  rowNames: Record<string, string>;
}
