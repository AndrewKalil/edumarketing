import type { Course, CourseCategory } from "~services";

import type { CourseGroup } from "./TeacherCourses.types";

// Courses under their category, in website order. A category with no course is left out.
export const getCourseGroups = (categories: CourseCategory[], courses: Course[]): CourseGroup[] =>
  categories
    .map((category) => ({
      category,
      courses: courses.filter((course) => course.categoryId === category.id),
    }))
    .filter((group) => group.courses.length > 0);
