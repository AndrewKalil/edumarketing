import { getGradeRangeLabel } from "@edumarketing/domain";
import { generatePath } from "react-router-dom";

import { AcademicsSearchParam, AppRoute } from "~constants";
import type { PublicCourse } from "~services";

import type { CourseGroup, CourseRowData } from "../AcademicsPage.types";
import type { CourseListParams, CourseListView } from "./CoursesSection.types";

const getGradeIdsByCourse = (params: CourseListParams): Map<string, Set<string>> => {
  const byCourse = new Map<string, Set<string>>();
  params.catalog.courseGrades.forEach((row) => {
    byCourse.set(row.courseId, (byCourse.get(row.courseId) ?? new Set<string>()).add(row.gradeId));
  });
  return byCourse;
};

const getCourseLink = (course: PublicCourse, gradeId: string | null) => ({
  pathname: generatePath(AppRoute.CourseDetail, { slug: course.slug }),
  search: gradeId ? `?${AcademicsSearchParam.Grade}=${gradeId}` : "",
});

// The course list for the chosen grade and subject area. Unknown ids in the address count as "all".
export const getCourseListView = (params: CourseListParams): CourseListView => {
  const { catalog } = params;
  const selectedGrade = catalog.grades.find((grade) => grade.id === params.gradeId) ?? null;
  const gradeIdsByCourse = getGradeIdsByCourse(params);
  const toRow = (course: PublicCourse): CourseRowData => {
    const gradeIds = gradeIdsByCourse.get(course.id) ?? new Set<string>();
    return {
      course,
      rangeLabel: getGradeRangeLabel(
        catalog.grades.filter((grade) => gradeIds.has(grade.id)),
        catalog.grades,
      ),
      to: getCourseLink(course, selectedGrade?.id ?? null),
    };
  };
  const gradeCourses = selectedGrade
    ? catalog.courses.filter((course) => gradeIdsByCourse.get(course.id)?.has(selectedGrade.id))
    : catalog.courses;
  const allGroups: CourseGroup[] = catalog.categories
    .map((category) => ({
      category,
      rows: gradeCourses.filter((course) => course.categoryId === category.id).map(toRow),
    }))
    .filter((group) => group.rows.length > 0);
  const subjects = allGroups.map(({ category }) => category);
  const activeSubjectId = subjects.some(({ id }) => id === params.subjectId) ? params.subjectId : null;
  return {
    selectedGrade,
    subjects,
    activeSubjectId,
    groups: activeSubjectId ? allGroups.filter(({ category }) => category.id === activeSubjectId) : allGroups,
  };
};
