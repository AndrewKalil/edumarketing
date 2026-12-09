import { ChangeOp, splitBookList } from "@edumarketing/domain";

import { COURSE_GRADES_TABLE, COURSES_TABLE, toSnakeCaseKeys } from "~services";
import type { Course, CourseGrade, DraftChangeInput } from "~services";

import type {
  GetDuplicateChangesParams,
  GetGradeGroupsParams,
  GetTaughtGradesParams,
  GradeGroup,
  TaughtGrade,
} from "./CourseEditPage.types";

const OTHER_GROUP_ID = "other";

export const hasBookList = (row: CourseGrade): boolean => splitBookList(row.bookList).length > 0;
export const hasCurriculumLink = (row: CourseGrade): boolean => row.curriculumDocumentId !== null;
export const hasMaterials = (row: CourseGrade): boolean => hasBookList(row) || hasCurriculumLink(row);

// Grades by division, in division order; grades whose division is gone come last.
export const getGradeGroups = (params: GetGradeGroupsParams): GradeGroup[] => {
  const { grades, divisions, otherLabel } = params;
  const divisionIds = new Set(divisions.map((division) => division.id));
  const groups = divisions.map((division) => ({
    id: division.id,
    name: division.name,
    grades: grades.filter((grade) => grade.divisionId === division.id),
  }));
  const orphans = grades.filter((grade) => !divisionIds.has(grade.divisionId));
  const withOrphans = orphans.length > 0 ? [...groups, { id: OTHER_GROUP_ID, name: otherLabel, grades: orphans }] : groups;
  return withOrphans.filter((group) => group.grades.length > 0);
};

// The course's grades in school order. Rows of archived grades are left out, as on the website.
export const getTaughtGrades = (params: GetTaughtGradesParams): TaughtGrade[] => {
  const { rows, grades } = params;
  return grades.flatMap((grade) => {
    const row = rows.find((candidate) => candidate.gradeId === grade.id);
    return row ? [{ row, grade, hasBooks: hasBookList(row), hasCurriculum: hasCurriculumLink(row) }] : [];
  });
};

// After the last course of the category.
export const getNextCourseSortOrder = (courses: Course[], categoryId: string): number =>
  courses
    .filter((course) => course.categoryId === categoryId)
    .reduce((next, course) => Math.max(next, course.sortOrder + 1), 0);

// The copy and its grade rows, as one batch: hidden from the website until someone shows it.
export const getDuplicateChanges = (params: GetDuplicateChangesParams): DraftChangeInput[] => {
  const { course, rows, copyId, name, slug, sortOrder } = params;
  const courseChange: DraftChangeInput = {
    op: ChangeOp.Create,
    tableName: COURSES_TABLE,
    rowId: copyId,
    field: null,
    value: toSnakeCaseKeys({
      categoryId: course.categoryId,
      name,
      slug,
      description: course.description,
      imageMediaId: course.imageMediaId,
      showOnSite: false,
      sortOrder,
    }),
  };
  const rowChanges = rows.map<DraftChangeInput>((row) => ({
    op: ChangeOp.Create,
    tableName: COURSE_GRADES_TABLE,
    rowId: crypto.randomUUID(),
    field: null,
    value: toSnakeCaseKeys({
      courseId: copyId,
      gradeId: row.gradeId,
      bookList: row.bookList,
      curriculumDocumentId: row.curriculumDocumentId,
    }),
  }));
  return [courseChange, ...rowChanges];
};
