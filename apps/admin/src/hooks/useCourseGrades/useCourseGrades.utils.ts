import type { CourseGrade } from "@edumarketing/domain";

import type { NormalizeCourseGradeInput } from "./useCourseGrades.types";

// A row made in my draft only carries the fields I set; the rest default as the database would.
export const normalizeCourseGrade = (row: NormalizeCourseGradeInput): CourseGrade => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  courseId: row.courseId ?? "",
  gradeId: row.gradeId ?? "",
  bookList: row.bookList ?? null,
  curriculumDocumentId: row.curriculumDocumentId ?? null,
});
