import type { Announcement } from "~services";

export interface AnnouncementCardProps {
  announcement: Announcement;
  // Slugs of every other announcement (live and draft), for the "already used" hint.
  otherSlugs: string[];
}

export interface UseAnnouncementSlugOptions {
  announcement: Announcement;
  otherSlugs: string[];
}
