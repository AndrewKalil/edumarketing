export interface Reason {
  id: string;
  schoolId: string;
  title: string;
  bodyMd: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface HistoryItem {
  id: string;
  schoolId: string;
  // Free text on purpose: "2019", "[Year]".
  yearLabel: string;
  bodyMd: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Principle {
  id: string;
  schoolId: string;
  title: string;
  bodyMd: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}
