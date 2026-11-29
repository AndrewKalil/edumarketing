import type { CourseCell, CourseLevel, CourseSubject, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

// A row created in my draft only carries the fields I set; the rest default as the database would.
export interface NormalizeCourseLevelInput extends Partial<CourseLevel> {
  id: string;
}

export interface NormalizeCourseSubjectInput extends Partial<CourseSubject> {
  id: string;
}

export interface NormalizeCourseCellInput extends Partial<CourseCell> {
  id: string;
}

export interface NormalizeTimetableScheduleInput extends Partial<TimetableSchedule> {
  id: string;
}

export interface NormalizeTimetableSlotInput extends Partial<TimetableSlot> {
  id: string;
}

export interface UseAcademicsTableOptions<TRow extends { id: string }> {
  tableName: string;
  schoolId: string;
  queryKey: string[];
  queryFn: () => Promise<TRow[]>;
  normalize: (row: TRow) => TRow;
  // Hides archived rows and puts the rest in website order. Defaults to leaving the rows as they are.
  prepare?: (rows: TRow[]) => TRow[];
}

export interface AcademicsBadgesProps {
  subjectCount: number;
  slotCount: number;
  unconfirmedCount: number;
}

export interface CountUnconfirmedOptions {
  levels: CourseLevel[];
  subjects: CourseSubject[];
  cells: CourseCell[];
  schedules: TimetableSchedule[];
  slots: TimetableSlot[];
}
