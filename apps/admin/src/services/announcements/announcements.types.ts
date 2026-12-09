export interface Announcement {
  id: string;
  schoolId: string;
  slug: string;
  title: string;
  subtitle: string;
  bodyMd: string;
  publishAt: string;
  expiresAt: string | null;
  isPinned: boolean;
  isWelcome: boolean;
  imageMediaId: string | null;
  linkUrl: string | null;
  documentId: string | null;
  sortOrder: number;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
  updatedBy: string | null;
}
