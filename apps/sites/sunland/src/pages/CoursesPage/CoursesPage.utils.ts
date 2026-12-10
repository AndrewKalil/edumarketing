import { getCourseCategories, getCourseGrades, getCourses, getDivisions, getGrades } from "~services";
import { getVisibleGrades } from "~utils";

import type { CoursesData, CoursesView } from "./CoursesPage.types";

export const getCoursesPageData = async (): Promise<CoursesData> => {
  const [divisions, grades, categories, courses, courseGrades] = await Promise.all([
    getDivisions(),
    getGrades(),
    getCourseCategories(),
    getCourses(),
    getCourseGrades(),
  ]);
  return { divisions, grades, categories, courses, courseGrades };
};

const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

export const getCoursesView = (data: CoursesData | undefined): CoursesView => ({
  catalog: {
    grades: getVisibleGrades({ divisions: data?.divisions ?? [], grades: data?.grades ?? [] }),
    categories: [...(data?.categories ?? [])].sort(bySortOrder),
    courses: [...(data?.courses ?? [])].sort(bySortOrder),
    courseGrades: data?.courseGrades ?? [],
  },
});
