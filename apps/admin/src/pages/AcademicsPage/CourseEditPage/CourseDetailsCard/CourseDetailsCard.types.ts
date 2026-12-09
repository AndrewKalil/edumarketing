import type { Course } from "~services";

import type { CategoryOption } from "../CourseEditPage.types";

export interface CourseDetailsCardProps {
  course: Course;
  categoryOptions: CategoryOption[];
}
