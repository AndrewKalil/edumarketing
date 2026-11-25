import { hasPlaceholderText } from "@edumarketing/domain";

import type { MoveItemOptions, RepeaterColumn, RepeaterInputIdOptions, RepeaterRowBase } from "./RepeaterCard.types";

// A row needs confirming while any of its text still holds a [placeholder].
export const rowNeedsConfirming = <TRow extends RepeaterRowBase>(row: TRow, columns: RepeaterColumn<TRow>[]): boolean =>
  columns.some((column) => hasPlaceholderText(column.getValue(row)));

export const countNeedingConfirmation = <TRow extends RepeaterRowBase>(
  rows: TRow[],
  columns: RepeaterColumn<TRow>[],
): number => rows.filter((row) => rowNeedsConfirming(row, columns)).length;

export const moveItem = <TItem>(options: MoveItemOptions<TItem>): TItem[] => {
  const { items, from, to } = options;
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
};

export const getNextSortOrder = (rows: RepeaterRowBase[]): number =>
  rows.length === 0 ? 0 : Math.max(...rows.map((row) => row.sortOrder)) + 1;

export const getRepeaterInputId = (options: RepeaterInputIdOptions): string => {
  const { tableName, rowId, field } = options;
  return `${tableName}-${rowId}-${field}`;
};
