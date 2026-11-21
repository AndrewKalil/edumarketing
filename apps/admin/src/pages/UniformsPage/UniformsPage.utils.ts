import type { UniformGroup, UniformOption } from "~services";

import { UNIFORM_NEW_LABEL } from "./UniformsPage.constants";
import type { NormalizeUniformGroupInput, NormalizeUniformOptionInput, SortOrdered } from "./UniformsPage.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizeUniformGroup = (row: NormalizeUniformGroupInput): UniformGroup => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  label: row.label ?? UNIFORM_NEW_LABEL,
  rulesMd: row.rulesMd ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
});

export const normalizeUniformOption = (row: NormalizeUniformOptionInput): UniformOption => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  groupId: row.groupId ?? "",
  caption: row.caption ?? "",
  imageMediaId: row.imageMediaId ?? null,
  sortOrder: row.sortOrder ?? 0,
});

export const bySortOrder = (first: SortOrdered, second: SortOrdered): number => first.sortOrder - second.sortOrder;

// Unique per row, so the labels of one card never point at another card's input.
export const getUniformInputId = (rowId: string, field: string): string => `uniform-${rowId}-${field}`;

export const groupOptionsByGroup = (options: UniformOption[]): Map<string, UniformOption[]> => {
  const grouped = new Map<string, UniformOption[]>();
  options.forEach((option) => grouped.set(option.groupId, [...(grouped.get(option.groupId) ?? []), option]));
  grouped.forEach((groupOptions, groupId) => grouped.set(groupId, [...groupOptions].sort(bySortOrder)));
  return grouped;
};
