import type { JsonValue } from "@edumarketing/domain";

export enum ValueKind {
  Empty = "empty",
  Text = "text",
  Boolean = "boolean",
  Date = "date",
}

export interface ChangeValueProps {
  value: JsonValue | null;
}
