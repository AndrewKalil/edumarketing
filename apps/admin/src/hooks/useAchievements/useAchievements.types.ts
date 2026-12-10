export interface NormalizeAchievementInput {
  id: string;
  schoolId?: string;
  yearLabel?: string;
  title?: string;
  description?: string | null;
  imageMediaId?: string | null;
  isFeatured?: boolean;
  sortOrder?: number;
  archivedAt?: string | null;
  publishedAt?: string | null;
}
