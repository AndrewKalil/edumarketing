import type { Announcement } from "~services";

export interface HeroText {
  title: string;
  subtitle: string | null;
}

export interface HeroProps {
  announcements: Announcement[];
}
