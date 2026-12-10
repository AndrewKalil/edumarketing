import type { To } from "react-router-dom";

import type {
  PublicCourse,
  PublicCourseCategory,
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

export interface DayTimetable extends PublicSchedule {
  slots: PublicSlot[];
}

export interface AcademicsView {
  sections: AcademicsSection[];
  subjectAreas: SubjectArea[];
  subjectAreasBand: Band;
  timetables: DayTimetable[];
}

export interface SectionSourceParams {
  divisions: PublicDivision[];
  grades: PublicGrade[];
}


// One tile on the Academics page: a category with at least one visible course.
export interface SubjectArea {
  category: PublicCourseCategory;
  courseCount: number;
  // The Courses page filtered to this category.
  to: To;
}
