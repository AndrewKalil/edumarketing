import type { PersonGender, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

import type { ImageFields } from "~types";

import type {
  COURSE_CATEGORIES_VIEW,
  COURSE_GRADES_VIEW,
  COURSES_VIEW,
  DIVISIONS_VIEW,
  GRADES_VIEW,
  TIMETABLE_SCHEDULES_VIEW,
  TIMETABLE_SLOTS_VIEW,
} from "./academics.constants";

export type AcademicsViewName =
  | typeof COURSE_CATEGORIES_VIEW
  | typeof COURSE_GRADES_VIEW
  | typeof COURSES_VIEW
  | typeof DIVISIONS_VIEW
  | typeof GRADES_VIEW
  | typeof TIMETABLE_SCHEDULES_VIEW
  | typeof TIMETABLE_SLOTS_VIEW;

// The views leave out archived and hidden rows. A division whose parent is hidden is still listed;
// buildDivisionTree drops it.
export interface PublicDivision extends ImageFields {
  id: string;
  parentId: string | null;
  name: string;
  leaderTitle: string | null;
  // Null when there is no leader or the leader is hidden.
  leaderPersonId: string | null;
  leaderHonorific: string | null;
  leaderFullName: string | null;
  leaderGender: PersonGender | null;
  description: string | null;
  sortOrder: number;
  // The division's own photo (Academics). `imagePath` and friends are the leader's photo (About).
  divisionImagePath: string | null;
  divisionImageAlt: string | null;
  divisionImagePosition: string | null;
}

export interface PublicGrade extends ImageFields {
  id: string;
  divisionId: string;
  title: string;
  description: string | null;
  sortOrder: number;
}

export interface PublicCourseCategory {
  id: string;
  name: string;
  sortOrder: number;
  // The names and keys staff chose in the admin; null means the default (see domain categoryStyle).
  icon: string | null;
  colour: string | null;
}

export interface PublicCourse extends ImageFields {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
}

export interface PublicCourseGrade {
  id: string;
  courseId: string;
  gradeId: string;
  // One book per line.
  bookList: string | null;
  curriculumName: string | null;
  curriculumPath: string | null;
  curriculumMimeType: string | null;
}

export type PublicSchedule = Pick<TimetableSchedule, "id" | "heading" | "sortOrder">;
export type PublicSlot = Pick<TimetableSlot, "id" | "scheduleId" | "timeText" | "activity" | "sortOrder">;
