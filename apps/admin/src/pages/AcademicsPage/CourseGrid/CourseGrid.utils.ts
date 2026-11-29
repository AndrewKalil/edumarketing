import { ACADEMICS_MAX_COLUMNS, hasPlaceholderText, splitCourseItems } from "@edumarketing/domain";
import type { CourseGridRow } from "@edumarketing/domain";

import type { GridTemplateOptions, KeyedCourseItem, MoveItemOptions } from "./CourseGrid.types";

const SUBJECT_COLUMN = "minmax(150px,1.1fr)";
const LEVEL_COLUMN = "minmax(150px,1fr)";
const ADD_COLUMN = "136px";
const ROW_END_COLUMN = "170px";

// The same template drives the header and every row, so the columns line up.
export const getGridTemplate = (options: GridTemplateOptions): string => {
  const { levelCount, hasAddColumn } = options;
  const levelColumns = levelCount > 0 ? `repeat(${levelCount}, ${LEVEL_COLUMN})` : "";
  return [SUBJECT_COLUMN, levelColumns, hasAddColumn ? ADD_COLUMN : "", ROW_END_COLUMN]
    .filter((part) => part !== "")
    .join(" ");
};

export const canAddColumn = (levelCount: number): boolean => levelCount < ACADEMICS_MAX_COLUMNS;

export const rowNeedsConfirming = (row: CourseGridRow): boolean =>
  hasPlaceholderText(row.subject.name) || Object.values(row.cells).some((cell) => hasPlaceholderText(cell.text));

export const countFilledCells = (rows: CourseGridRow[], levelId: string): number =>
  rows.filter((row) => (row.cells[levelId]?.text ?? "").trim() !== "").length;

export const getNextSortOrder = (items: { sortOrder: number }[]): number =>
  items.length === 0 ? 0 : Math.max(...items.map((item) => item.sortOrder)) + 1;

export const moveItem = <TItem>(options: MoveItemOptions<TItem>): TItem[] => {
  const { items, from, to } = options;
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
};

// One keyed entry per comma-separated item; a repeated item gets its occurrence number so keys stay unique.
export const getKeyedItems = (text: string): KeyedCourseItem[] => {
  const seen = new Map<string, number>();
  return splitCourseItems(text).map((item) => {
    const occurrence = (seen.get(item) ?? 0) + 1;
    seen.set(item, occurrence);
    return { key: item + "#" + occurrence, text: item };
  });
};
