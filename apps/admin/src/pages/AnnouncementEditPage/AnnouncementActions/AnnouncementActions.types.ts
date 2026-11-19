import type { Announcement } from "~services";

export interface AnnouncementActionsProps {
  announcement: Announcement;
  // The row exists only in my draft.
  isNew: boolean;
}
