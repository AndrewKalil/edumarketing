export interface NormalizeCourseGradeInput {
  id: string;
  schoolId?: string;
  courseId?: string;
  gradeId?: string;
  bookList?: string | null;
  curriculumDocumentId?: string | null;
}
