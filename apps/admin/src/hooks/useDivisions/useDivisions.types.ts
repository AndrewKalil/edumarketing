export interface NormalizeDivisionInput {
  id: string;
  schoolId?: string;
  parentId?: string | null;
  name?: string;
  leaderTitle?: string | null;
  leaderPersonId?: string | null;
  imageMediaId?: string | null;
  description?: string | null;
  showOnSite?: boolean;
  sortOrder?: number;
  archivedAt?: string | null;
  publishedAt?: string | null;
}

export interface DivisionOption {
  value: string;
  label: string;
}
