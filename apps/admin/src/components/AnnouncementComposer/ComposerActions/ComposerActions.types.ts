import type { Announcement, AnnouncementDisplayStatus } from "~services";

export interface ComposerActionsProps {
  announcement: Announcement;
  // The row exists only in my draft.
  isNew: boolean;
  status: AnnouncementDisplayStatus;
}
