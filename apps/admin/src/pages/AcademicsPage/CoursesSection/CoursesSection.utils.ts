import { getGradeRangeLabel, splitBookList } from "@edumarketing/domain";
import cn from "classnames";

import { ListRowStatusKind } from "~components";
import type { Course, CourseGrade } from "~services";

import { MaterialsCoverage } from "./CoursesSection.constants";
import type {
  CategoryEntry,
  CourseEntry,
  CourseFilterValues,
  GetCategoryEntriesParams,
  GetMaterialsSummaryParams,
  MaterialsCopy,
  MaterialsSummary,
  SortOrderSource,
} from "./CoursesSection.types";

const hasBooks = (row: CourseGrade): boolean => splitBookList(row.bookList).length > 0;
const hasCurriculum = (row: CourseGrade): boolean => row.curriculumDocumentId !== null;

// Green only when every grade has it; a course with no grades has nothing yet.
export const getMaterialsSummary = (params: GetMaterialsSummaryParams): MaterialsSummary => {
  const { rows, hasMaterial } = params;
  const count = rows.filter(hasMaterial).length;
  const total = rows.length;
  const coverage =
    total > 0 && count === total ? MaterialsCoverage.All : count > 0 ? MaterialsCoverage.Some : MaterialsCoverage.None;
  return { coverage, count, total };
};

export const getMaterialsLabel = (summary: MaterialsSummary, copy: MaterialsCopy): string => {
  if (summary.coverage === MaterialsCoverage.All) return copy.all;
  if (summary.coverage === MaterialsCoverage.Some) return copy.some(summary.count, summary.total);
  return copy.none;
};

// Green when every grade has it, muted otherwise.
export const getMaterialsIconClassName = (summary: MaterialsSummary): string =>
  cn(
    "inline-flex p-1",
    summary.coverage === MaterialsCoverage.All ? "text-[color:var(--color-success)]" : "text-[color:var(--color-muted)]",
  );

// A search or grade filter hides groups with nothing left; the Category filter alone keeps its (maybe empty) group.
export const isNarrowingCourses = (filters: CourseFilterValues): boolean =>
  filters.search.trim() !== "" || filters.gradeId !== null;

export const isFilteringCourses = (filters: CourseFilterValues): boolean =>
  isNarrowingCourses(filters) || filters.categoryId !== null;

const matchesSearch = (name: string, search: string): boolean =>
  search.trim() === "" || name.toLowerCase().includes(search.trim().toLowerCase());

// Categories in website order, each with its courses (filtered) and what every course row shows.
export const getCategoryEntries = (params: GetCategoryEntriesParams): CategoryEntry[] => {
  const { categories, courses, courseGrades, grades, filters } = params;
  const gradeById = new Map(grades.map((grade) => [grade.id, grade]));
  // Rows of archived grades do not count: the website does not list them.
  const rowsByCourse = courseGrades
    .filter((row) => gradeById.has(row.gradeId))
    .reduce((byCourse, row) => byCourse.set(row.courseId, [...(byCourse.get(row.courseId) ?? []), row]), new Map<string, CourseGrade[]>());

  const toEntry = (course: Course): CourseEntry => {
    const rows = rowsByCourse.get(course.id) ?? [];
    const courseGradeList = rows.flatMap((row) => gradeById.get(row.gradeId) ?? []);
    return {
      id: course.id,
      course,
      gradeRangeLabel: getGradeRangeLabel(courseGradeList, grades),
      books: getMaterialsSummary({ rows, hasMaterial: hasBooks }),
      curriculum: getMaterialsSummary({ rows, hasMaterial: hasCurriculum }),
    };
  };

  return categories
    .filter((category) => filters.categoryId === null || category.id === filters.categoryId)
    .map((category) => {
      const categoryCourses = courses.filter((course) => course.categoryId === category.id);
      return {
        id: category.id,
        category,
        courseCount: categoryCourses.length,
        entries: categoryCourses
          .filter(
            (course) =>
              matchesSearch(course.name, filters.search) &&
              (filters.gradeId === null ||
                (rowsByCourse.get(course.id) ?? []).some((row) => row.gradeId === filters.gradeId)),
          )
          .map(toEntry),
      };
    })
    .filter((entry) => !isNarrowingCourses(filters) || entry.entries.length > 0);
};

// After the last of the given rows.
export const getNextSortOrder = (rows: SortOrderSource[]): number =>
  rows.reduce((next, row) => Math.max(next, row.sortOrder + 1), 0);

// Only exceptions are flagged. Hidden wins over a missing description.
export const getCourseStatus = (course: Course): ListRowStatusKind | null => {
  if (!course.showOnSite) return ListRowStatusKind.Hidden;
  if ((course.description ?? "").trim() === "") return ListRowStatusKind.Attention;
  return null;
};

