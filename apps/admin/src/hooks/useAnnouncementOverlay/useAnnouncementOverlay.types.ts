import type { Announcement, AnnouncementDisplayStatus } from "~services";

export interface AnnouncementEntry {
  announcement: Announcement;
  status: AnnouncementDisplayStatus;
  // Some field of this row differs from the live site (small "Changed" dot in the list).
  hasPendingChanges: boolean;
  // The row exists only in my draft.
  isNew: boolean;
}

export interface UseAnnouncementOverlayResult {
  entries: AnnouncementEntry[];
  isLoading: boolean;
  timezone: string;
  now: Date;
}
