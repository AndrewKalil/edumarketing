export interface NormalizeGradeInput {
  id: string;
  schoolId?: string;
  divisionId?: string;
  title?: string;
  description?: string | null;
  imageMediaId?: string | null;
  showOnSite?: boolean;
  sortOrder?: number;
  archivedAt?: string | null;
  publishedAt?: string | null;
}
