export interface NormalizeCourseInput {
  id: string;
  schoolId?: string;
  categoryId?: string;
  name?: string;
  slug?: string;
  description?: string | null;
  imageMediaId?: string | null;
  showOnSite?: boolean;
  sortOrder?: number;
  archivedAt?: string | null;
  publishedAt?: string | null;
}
