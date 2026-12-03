import type { CourseCell, CourseLevel, CourseSubject, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

import type {
  COURSE_CELLS_VIEW,
  COURSE_LEVELS_VIEW,
  COURSE_SUBJECTS_VIEW,
  TIMETABLE_SCHEDULES_VIEW,
  TIMETABLE_SLOTS_VIEW,
} from "./academics.constants";

export type AcademicsViewName =
  | typeof COURSE_CELLS_VIEW
  | typeof COURSE_LEVELS_VIEW
  | typeof COURSE_SUBJECTS_VIEW
  | typeof TIMETABLE_SCHEDULES_VIEW
  | typeof TIMETABLE_SLOTS_VIEW;

// The views already leave out archived rows, so the published fields are all there is.
export type PublicCourseLevel = Pick<CourseLevel, "id" | "heading" | "sortOrder">;
export type PublicCourseSubject = Pick<CourseSubject, "id" | "name" | "sortOrder">;
export type PublicCourseCell = Pick<CourseCell, "id" | "subjectId" | "levelId" | "text">;
export type PublicSchedule = Pick<TimetableSchedule, "id" | "heading" | "sortOrder">;
export type PublicSlot = Pick<TimetableSlot, "id" | "scheduleId" | "timeText" | "activity" | "sortOrder">;
