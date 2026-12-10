import type { To } from "react-router-dom";

import type {
  PublicCourse,
  PublicCourseCategory,
  PublicCourseGrade,
  PublicDivision,
  PublicGrade,
} from "~services";

export interface CoursesData {
  divisions: PublicDivision[];
  grades: PublicGrade[];
  categories: PublicCourseCategory[];
  courses: PublicCourse[];
  courseGrades: PublicCourseGrade[];
}

// Everything the course filters and list read. Grades are in school order.
export interface CourseCatalog {
  grades: PublicGrade[];
  categories: PublicCourseCategory[];
  courses: PublicCourse[];
  courseGrades: PublicCourseGrade[];
}

export interface CoursesView {
  catalog: CourseCatalog;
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
