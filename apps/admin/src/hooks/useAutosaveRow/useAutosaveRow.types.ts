import type { JsonValue } from "@edumarketing/domain";

export interface CreateRowOptions {
  tableName: string;
  // App-shaped (camelCase) column values; child rows include their parent id.
  initialValues: Record<string, JsonValue>;
}

export interface RowTarget {
  tableName: string;
  rowId: string;
}
