import { hasPlaceholderText } from "@edumarketing/domain";
import type { CourseCell, CourseLevel, CourseSubject, JsonValue, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

import type {
  CountUnconfirmedOptions,
  NormalizeCourseCellInput,
  NormalizeCourseLevelInput,
  NormalizeCourseSubjectInput,
  NormalizeTimetableScheduleInput,
  NormalizeTimetableSlotInput,
} from "./AcademicsPage.types";

export const normalizeCourseLevel = (row: NormalizeCourseLevelInput): CourseLevel => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  heading: row.heading ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeCourseSubject = (row: NormalizeCourseSubjectInput): CourseSubject => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  name: row.name ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeCourseCell = (row: NormalizeCourseCellInput): CourseCell => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  subjectId: row.subjectId ?? "",
  levelId: row.levelId ?? "",
  text: row.text ?? "",
});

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

// A subject row, column heading, cell, time or activity holding [square brackets] still needs the school's input.
export const countUnconfirmed = (options: CountUnconfirmedOptions): number => {
  const { levels, subjects, cells, schedules, slots } = options;
  const liveScheduleIds = new Set(schedules.map((schedule) => schedule.id));
  const liveLevelIds = new Set(levels.map((level) => level.id));
  const cellsBySubject = new Map<string, boolean>();
  cells
    .filter((cell) => liveLevelIds.has(cell.levelId) && hasPlaceholderText(cell.text))
    .forEach((cell) => cellsBySubject.set(cell.subjectId, true));
  return (
    subjects.filter((subject) => hasPlaceholderText(subject.name) || cellsBySubject.has(subject.id)).length +
    levels.filter((level) => hasPlaceholderText(level.heading)).length +
    schedules.filter((schedule) => hasPlaceholderText(schedule.heading)).length +
    slots.filter((slot) => liveScheduleIds.has(slot.scheduleId))
      .filter((slot) => hasPlaceholderText(slot.timeText) || hasPlaceholderText(slot.activity)).length
  );
};
