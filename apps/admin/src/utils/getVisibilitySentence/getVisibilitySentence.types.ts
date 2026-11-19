import type { AnnouncementDisplayStatus } from "~services";

export interface VisibilitySentenceOptions {
  status: AnnouncementDisplayStatus;
  publishAt: string;
  expiresAt: string | null;
  timezone: string;
}
