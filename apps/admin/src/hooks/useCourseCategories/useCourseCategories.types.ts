export interface NormalizeCourseCategoryInput {
  id: string;
  schoolId?: string;
  name?: string;
  sortOrder?: number;
  archivedAt?: string | null;
  publishedAt?: string | null;
}
