import type { PublicCourse, PublicCourseCategory, PublicCourseGrade, PublicGrade } from "~services";

export interface CoursePageData {
  course: PublicCourse;
  category: PublicCourseCategory | null;
  // Every visible grade, in school order; used for the "Taught in" wording.
  grades: PublicGrade[];
  // This course's rows only.
  courseGrades: PublicCourseGrade[];
  // The other visible courses in the same category, in list order.
  related: PublicCourse[];
}

export interface CurriculumLink {
  href: string;
  // "Grade 7 science (PDF)"
  label: string;
}

export interface MaterialsTab {
  grade: PublicGrade;
  books: string[];
  curriculum: CurriculumLink | null;
}

export interface CourseView {
  course: PublicCourse;
  category: PublicCourseCategory | null;
  // "Grades 7 to 12"
  taughtIn: string;
  tabs: MaterialsTab[];
  // Every grade has the same books and curriculum: one list, no tabs.
  isShared: boolean;
  // At least one grade has a book or a curriculum file; otherwise the materials section is left out.
  hasMaterials: boolean;
  related: PublicCourse[];
}

export interface CourseLoaderArgs {
  params: Record<string, string | undefined>;
}
