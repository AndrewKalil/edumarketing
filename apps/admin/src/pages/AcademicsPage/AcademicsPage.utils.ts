import type { JsonValue, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

import type {
  NormalizeTimetableScheduleInput,
  NormalizeTimetableSlotInput,
} from "./AcademicsPage.types";

export const normalizeTimetableSchedule = (row: NormalizeTimetableScheduleInput): TimetableSchedule => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  heading: row.heading ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeTimetableSlot = (row: NormalizeTimetableSlotInput): TimetableSlot => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  scheduleId: row.scheduleId ?? "",
  timeText: row.timeText ?? "",
  activity: row.activity ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

// Live rows in website order; the page never shows an archived row.
export const prepareOrderedRows = <TRow extends { sortOrder: number; archivedAt: string | null }>(
  rows: TRow[],
): TRow[] => rows.filter((row) => row.archivedAt === null).sort(bySortOrder);

// App-shaped values of a new, empty row, and of a copy of a row.
export const getNewSlotValues = (scheduleId: string, sortOrder: number): Record<string, JsonValue> => ({
  scheduleId,
  timeText: "",
  activity: "",
  sortOrder,
});

export const getSlotValues = (row: TimetableSlot, sortOrder: number): Record<string, JsonValue> => ({
  scheduleId: row.scheduleId,
  timeText: row.timeText,
  activity: row.activity,
  sortOrder,
});

export const getSlotName = (row: TimetableSlot): string => row.activity || row.timeText || "new time";
