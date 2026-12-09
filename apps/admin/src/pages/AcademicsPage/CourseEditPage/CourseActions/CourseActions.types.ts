import type { Course, CourseGrade } from "~services";

export interface CourseActionsProps {
  course: Course;
  courseRows: CourseGrade[];
  // Made in my draft: it is deleted rather than archived.
  isNew: boolean;
  newCourseGradeIds: Set<string>;
  takenSlugs: Set<string>;
  nextSortOrder: number;
  coursesPath: string;
}
