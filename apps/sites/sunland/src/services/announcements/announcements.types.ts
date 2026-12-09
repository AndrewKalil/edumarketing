import type { ImageFields } from "~types";

export interface Announcement extends ImageFields {
  id: string;
  slug: string;
  title: string | null;
  subtitle: string | null;
  bodyMd: string | null;
  publishAt: string;
  expiresAt: string | null;
  isPinned: boolean;
  isWelcome: boolean;
  linkUrl: string | null;
  attachmentName: string | null;
  attachmentPath: string | null;
  attachmentSizeBytes: number | null;
}
