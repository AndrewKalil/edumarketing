import type { ReactNode } from "react";
import type { JsonValue, SchoolDetails } from "@edumarketing/domain";

export interface RepeaterRowBase {
  id: string;
  sortOrder: number;
}

export interface RepeaterColumn<TRow extends RepeaterRowBase> {
  // snake_case column name, as record_change expects.
  field: string;
  label: string;
  placeholder: string;
  // Tailwind width classes for the field's wrapper inside the row.
  className: string;
  isMultiline?: boolean;
  // A Markdown field (toolbar editor) instead of a plain input.
  isMarkdown?: boolean;
  // A body-like field that may be offered a link to a school detail while empty.
  canFillFromDetails?: boolean;
  getValue: (row: TRow) => string | null;
}

export interface RepeaterCopy {
  // Singular name of one row, e.g. "step".
  itemLabel: string;
  addLabel: string;
  emptyTitle: string;
  emptyHint: string;
  removed: string;
  // Warning above the list when it gets long.
  longList: string;
}

export interface RepeaterCardProps<TRow extends RepeaterRowBase> {
  title: ReactNode;
  description?: string;
  // Sits in the header beside the add button, e.g. a remove for the whole card.
  extraAction?: ReactNode;
  // A quiet note under the list, shown in the card footer.
  footer?: ReactNode;
  tableName: string;
  // Active rows in display order, from the draft overlay.
  rows: TRow[];
  // Ids of rows created in my draft; removing one deletes it instead of archiving.
  newRowIds: ReadonlySet<string>;
  columns: RepeaterColumn<TRow>[];
  copy: RepeaterCopy;
  // Shows 1, 2, 3 beside each row. Only for lists where the order is the content.
  isNumbered?: boolean;
  getRowName: (row: TRow) => string;
  // App-shaped (camelCase) values of a new, empty row.
  getInitialValues: (sortOrder: number) => Record<string, JsonValue>;
  // App-shaped (camelCase) values to copy a row.
  getRowValues: (row: TRow, sortOrder: number) => Record<string, JsonValue>;
}

export interface RepeaterRowProps<TRow extends RepeaterRowBase> {
  row: TRow;
  index: number;
  total: number;
  tableName: string;
  columns: RepeaterColumn<TRow>[];
  isNumbered: boolean;
  isReadOnly: boolean;
  needsConfirming: boolean;
  shouldFocus: boolean;
  name: string;
  onFocused: () => void;
  onMove: (row: TRow, delta: number) => void;
  onDuplicate: (row: TRow) => void;
  onRemove: (row: TRow) => void;
}

export interface RowConfirmationOptions<TRow extends RepeaterRowBase> {
  row: TRow;
  columns: RepeaterColumn<TRow>[];
  // The school's details, so a link to an unset one counts as a placeholder.
  details: SchoolDetails;
}

export interface ConfirmationCountOptions<TRow extends RepeaterRowBase> {
  rows: TRow[];
  columns: RepeaterColumn<TRow>[];
  details: SchoolDetails;
}

export interface MoveItemOptions<TItem> {
  items: TItem[];
  from: number;
  to: number;
}

export interface RepeaterInputIdOptions {
  tableName: string;
  rowId: string;
  field: string;
}

export interface RepeaterEmptyStateProps {
  title: string;
  hint: string;
  // Defaults to a list icon.
  icon?: ReactNode;
}
