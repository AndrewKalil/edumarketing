export interface NormalizeCourseCategoryInput {
  id: string;
  schoolId?: string;
  name?: string;
  sortOrder?: number;
  icon?: string | null;
  colour?: string | null;
  archivedAt?: string | null;
  publishedAt?: string | null;
}
