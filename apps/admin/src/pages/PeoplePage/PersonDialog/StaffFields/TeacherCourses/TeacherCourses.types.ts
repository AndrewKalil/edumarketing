import type { Course, CourseCategory, Person } from "~services";

export interface TeacherCoursesProps {
  person: Person;
}

export interface CourseGroup {
  category: CourseCategory;
  courses: Course[];
}
