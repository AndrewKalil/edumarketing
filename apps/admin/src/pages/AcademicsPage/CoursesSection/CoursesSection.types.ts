import type { Course, CourseCategory, CourseGrade, Grade } from "~services";

import type { CategoryDialogMode, MaterialsCoverage } from "./CoursesSection.constants";

// How many of a course's grades have books (or a curriculum), for the green icon and its tooltip.
export interface MaterialsSummary {
  coverage: MaterialsCoverage;
  count: number;
  total: number;
}

// One row of a category. The id is the course's, so the sortable list can key on it.
export interface CourseEntry {
  id: string;
  course: Course;
  gradeRangeLabel: string;
  books: MaterialsSummary;
  curriculum: MaterialsSummary;
}

// One category and the courses shown under it. The id is the category's.
export interface CategoryEntry {
  id: string;
  category: CourseCategory;
  // Every course of the category, filters ignored: Archive is offered only at zero.
  courseCount: number;
  entries: CourseEntry[];
}

export interface CourseFilterValues {
  search: string;
  categoryId: string | null;
  gradeId: string | null;
}

export interface GetCategoryEntriesParams {
  categories: CourseCategory[];
  courses: Course[];
  courseGrades: CourseGrade[];
  grades: Grade[];
  filters: CourseFilterValues;
}

export interface GetMaterialsSummaryParams {
  rows: CourseGrade[];
  hasMaterial: (row: CourseGrade) => boolean;
}

export interface MaterialsCopy {
  all: string;
  some: (count: number, total: number) => string;
  none: string;
}

// The open category dialog: adding a new one, or renaming an existing one.
export interface CategoryDialogState {
  mode: CategoryDialogMode;
  categoryId: string | null;
  name: string;
  // The saved values; null for a new category and for an existing one never styled.
  icon: string | null;
  colour: string | null;
}

export interface SortOrderSource {
  sortOrder: number;
}
