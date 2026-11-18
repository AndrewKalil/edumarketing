import type { JsonValue } from "@edumarketing/domain";

// One field of a confirm-mode edit (a modal that edits several fields at once).
export interface AutosaveFieldChange {
  tableName: string;
  rowId: string;
  // snake_case column name.
  field: string;
  value: JsonValue | null;
  // What the screen shows now; equal values are not sent.
  effectiveValue: JsonValue | null;
}

export interface ReorderRow {
  id: string;
  sortOrder: number;
}

export interface ReorderOptions {
  tableName: string;
  // Row ids in their new order, top to bottom.
  orderedIds: string[];
  // Rows as the user currently sees them (the overlay), to find which positions changed.
  currentRows: ReorderRow[];
}
