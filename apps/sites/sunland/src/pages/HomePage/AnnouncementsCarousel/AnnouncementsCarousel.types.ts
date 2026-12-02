import type { Announcement } from "~services";
import type { Band } from "~utils";

export interface AnnouncementsCarouselProps {
  announcements: Announcement[];
  band?: Band;
}
