import type { To } from "react-router-dom";

import type {
  PublicCourse,
  PublicCourseCategory,
  PublicCourseGrade,
  PublicDivision,
  PublicGrade,
  PublicSchedule,
  PublicSlot,
} from "~services";
import type { Band } from "~utils";

export interface AcademicsData {
  divisions: PublicDivision[];
  grades: PublicGrade[];
  categories: PublicCourseCategory[];
  courses: PublicCourse[];
  courseGrades: PublicCourseGrade[];
  schedules: PublicSchedule[];
  slots: PublicSlot[];
}

// The grades of one division, or the top division's own grades (no name then).
export interface GradeColumn {
  id: string;
  name: string | null;
  leaderLine: string | null;
  grades: PublicGrade[];
}

export interface AcademicsSection {
  // The section's id on the page, made from the division name.
  anchor: string;
  division: PublicDivision;
  // "Grades 7 to 12. Led by Senior master Mr. A. Name."
  subline: string;
  columns: GradeColumn[];
  band: Band;
}

// Everything the course filters and list read. Grades are in school order.
export interface CourseCatalog {
  grades: PublicGrade[];
  categories: PublicCourseCategory[];
  courses: PublicCourse[];
  courseGrades: PublicCourseGrade[];
}

export interface DayTimetable extends PublicSchedule {
  slots: PublicSlot[];
}

export interface AcademicsView {
  sections: AcademicsSection[];
  catalog: CourseCatalog;
  coursesBand: Band;
  timetables: DayTimetable[];
}

export interface SectionSourceParams {
  divisions: PublicDivision[];
  grades: PublicGrade[];
}

export interface CourseRowData {
  course: PublicCourse;
  // "Grades 7 to 12"; empty when the course is not taught in any visible grade.
  rangeLabel: string;
  to: To;
}

export interface CourseGroup {
  category: PublicCourseCategory;
  rows: CourseRowData[];
}

