import type {
  CurrentLunchWeek,
  PaymentMethod,
  PublicCourse,
  PublicCourseGrade,
  PublicDivision,
  PublicGrade,
  SchoolDocument,
  UniformGroup,
} from "~services";

export interface ResourcesData {
  documents: SchoolDocument[];
  uniformGroups: UniformGroup[];
  lunchWeek: CurrentLunchWeek | null;
  paymentMethods: PaymentMethod[];
  divisions: PublicDivision[];
  grades: PublicGrade[];
  courses: PublicCourse[];
  courseGrades: PublicCourseGrade[];
}

export interface BookCourse {
  courseId: string;
  courseName: string;
  // One entry per line as typed.
  books: string[];
}

export interface BookGrade {
  grade: PublicGrade;
  courses: BookCourse[];
}

export interface ResourcesView {
  uniformGroups: UniformGroup[];
  bookGrades: BookGrade[];
  forms: SchoolDocument[];
  uniformGuide: SchoolDocument | null;
  lunchDocument: SchoolDocument | null;
  paymentMethods: PaymentMethod[];
}
