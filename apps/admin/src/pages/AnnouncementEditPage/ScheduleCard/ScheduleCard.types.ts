import type { Announcement } from "~services";

export interface ScheduleCardProps {
  announcement: Announcement;
  // Another announcement is pinned and live right now.
  hasOtherLivePinned: boolean;
}
