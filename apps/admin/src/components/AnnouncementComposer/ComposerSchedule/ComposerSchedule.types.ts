import type { Announcement } from "~services";

export interface ComposerScheduleProps {
  announcement: Announcement;
  hasOtherLivePinned: boolean;
}
