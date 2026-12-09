import type { Course, CourseGrade, Division, Grade } from "~services";

// One division's grades, for the "Taught in" chips.
export interface GradeGroup {
  id: string;
  name: string;
  grades: Grade[];
}

// A grade the course is taught in: its course_grades row and the grade itself.
export interface TaughtGrade {
  row: CourseGrade;
  grade: Grade;
  hasBooks: boolean;
  hasCurriculum: boolean;
}

export interface GetGradeGroupsParams {
  grades: Grade[];
  divisions: Division[];
  otherLabel: string;
}

export interface GetTaughtGradesParams {
  rows: CourseGrade[];
  grades: Grade[];
}

export interface GetDuplicateChangesParams {
  course: Course;
  rows: CourseGrade[];
  copyId: string;
  name: string;
  slug: string;
  sortOrder: number;
}

export interface CategoryOption {
  value: string;
  label: string;
}
