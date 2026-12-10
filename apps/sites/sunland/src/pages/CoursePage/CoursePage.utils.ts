import { getGradeRangeLabel, hasSharedMaterials, splitBookList } from "@edumarketing/domain";

import { getCourseBySlug, getCourseCategories, getCourseGrades, getCourses, getDivisions, getDocumentUrl, getGrades } from "~services";
import { getVisibleGrades } from "~utils";
import type { PublicCourseGrade } from "~services";

import { EXTENSION_SEPARATOR, FILE_TYPE_LABELS } from "./CoursePage.constants";
import type { CoursePageData, CourseView, CurriculumLink, MaterialsTab } from "./CoursePage.types";

const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

// Null when no visible course has this address.
export const getCoursePageData = async (slug: string): Promise<CoursePageData | null> => {
  const course = await getCourseBySlug(slug);
  if (!course) return null;
  const [categories, courses, divisions, grades, courseGrades] = await Promise.all([
    getCourseCategories(),
    getCourses(),
    getDivisions(),
    getGrades(),
    getCourseGrades(),
  ]);
  return {
    course,
    category: categories.find(({ id }) => id === course.categoryId) ?? null,
    grades: getVisibleGrades({ divisions, grades }),
    courseGrades: courseGrades.filter(({ courseId }) => courseId === course.id),
    related: courses
      .filter(({ id, categoryId }) => categoryId === course.categoryId && id !== course.id)
      .sort(bySortOrder),
  };
};

const getFileTypeLabel = (row: PublicCourseGrade): string => {
  const known = row.curriculumMimeType ? FILE_TYPE_LABELS[row.curriculumMimeType] : undefined;
  if (known) return known;
  const path = row.curriculumPath ?? "";
  return path.slice(path.lastIndexOf(EXTENSION_SEPARATOR) + 1).toUpperCase();
};

const getCurriculumLink = (row: PublicCourseGrade): CurriculumLink | null =>
  row.curriculumPath && row.curriculumName
    ? { href: getDocumentUrl(row.curriculumPath), label: `${row.curriculumName} (${getFileTypeLabel(row)})` }
    : null;

export const getCourseView = (data: CoursePageData): CourseView => {
  const { course, category, grades, courseGrades, related } = data;
  const rowsByGrade = new Map(courseGrades.map((row) => [row.gradeId, row]));
  const tabs: MaterialsTab[] = grades.flatMap((grade) => {
    const row = rowsByGrade.get(grade.id);
    return row ? [{ grade, books: splitBookList(row.bookList), curriculum: getCurriculumLink(row) }] : [];
  });
  const taughtGrades = tabs.map(({ grade }) => grade);
  return {
    course,
    category,
    taughtIn: getGradeRangeLabel(taughtGrades, grades),
    tabs,
    hasMaterials: tabs.some(({ books, curriculum }) => books.length > 0 || curriculum !== null),
    isShared: hasSharedMaterials({
      rows: courseGrades.filter(({ gradeId }) => taughtGrades.some(({ id }) => id === gradeId)),
      getBookList: (row) => row.bookList,
      getCurriculumKey: (row) => row.curriculumPath,
    }),
    related,
  };
};

export const getCourseTitle = (data: unknown): string | undefined =>
  (data as { data: CoursePageData | null } | null | undefined)?.data?.course.name;
