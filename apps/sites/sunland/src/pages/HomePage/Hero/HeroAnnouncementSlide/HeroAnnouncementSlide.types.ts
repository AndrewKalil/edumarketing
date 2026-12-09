import type { Announcement } from "~services";

export interface HeroAnnouncementSlideProps {
  announcement: Announcement;
  isActive: boolean;
  label: string;
}
