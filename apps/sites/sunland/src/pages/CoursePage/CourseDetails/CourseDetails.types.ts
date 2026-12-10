import type { PublicCourseCategory } from "~services";

export interface CourseDetailsProps {
  category: PublicCourseCategory | null;
  taughtIn: string;
}
