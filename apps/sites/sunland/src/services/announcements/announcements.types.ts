import type { ImageFields } from "~types";

export interface Announcement extends ImageFields {
  id: string;
  slug: string;
  title: string | null;
  bodyMd: string | null;
  publishAt: string;
  expiresAt: string | null;
  isPinned: boolean;
  linkUrl: string | null;
  attachmentName: string | null;
  attachmentPath: string | null;
  attachmentSizeBytes: number | null;
}
