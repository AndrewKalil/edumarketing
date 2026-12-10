import type { PublicCourse, PublicCourseCategory } from "~services";

export interface MoreInCategoryProps {
  category: PublicCourseCategory;
  courses: PublicCourse[];
}
