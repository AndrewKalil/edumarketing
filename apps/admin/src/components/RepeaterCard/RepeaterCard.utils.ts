import { hasPlaceholderText, resolveSchoolDetails } from "@edumarketing/domain";

import type {
  ConfirmationCountOptions,
  MoveItemOptions,
  RepeaterInputIdOptions,
  RepeaterRowBase,
  RowConfirmationOptions,
} from "./RepeaterCard.types";

// A row needs confirming while any of its text, as visitors would read it, still holds a [placeholder].
export const rowNeedsConfirming = <TRow extends RepeaterRowBase>(options: RowConfirmationOptions<TRow>): boolean => {
  const { row, columns, details } = options;
  return columns.some((column) => {
    const text = column.getValue(row);
    return text !== null && hasPlaceholderText(resolveSchoolDetails({ text, details }));
  });
};

export const countNeedingConfirmation = <TRow extends RepeaterRowBase>(options: ConfirmationCountOptions<TRow>): number => {
  const { rows, columns, details } = options;
  return rows.filter((row) => rowNeedsConfirming({ row, columns, details })).length;
};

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
