import type { Course, CourseGrade } from "~services";

export interface CourseGradesCardProps {
  course: Course;
  courseRows: CourseGrade[];
}
