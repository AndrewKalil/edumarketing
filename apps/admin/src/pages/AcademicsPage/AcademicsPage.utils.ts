import type { JsonValue, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

import { AcademicsSection, SchoolRoutePath } from "~constants";

import { PATH_SEPARATOR } from "./AcademicsPage.constants";
import type {
  AcademicsSectionItem,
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

// The section the page is on: the path segment right after "academics".
export const getActiveSection = (pathname: string, items: AcademicsSectionItem[]): AcademicsSection | null => {
  const segments = pathname.split(PATH_SEPARATOR);
  const academicsIndex = segments.indexOf(SchoolRoutePath.Academics);
  const segment = academicsIndex === -1 ? undefined : segments[academicsIndex + 1];
  return items.find((item) => item.section === segment)?.section ?? null;
};

// One course's page: "courses" right after "academics", then the course id.
export const isCoursePagePath = (pathname: string): boolean => {
  const segments = pathname.split(PATH_SEPARATOR).filter((segment) => segment !== "");
  const academicsIndex = segments.indexOf(SchoolRoutePath.Academics);
  return (
    academicsIndex !== -1 &&
    segments[academicsIndex + 1] === AcademicsSection.Courses &&
    segments[academicsIndex + 2] !== undefined
  );
};
