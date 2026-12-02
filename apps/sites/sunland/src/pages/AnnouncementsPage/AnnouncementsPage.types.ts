import type { Announcement } from "~services";

export interface AnnouncementsSlice {
  items: Announcement[];
  page: number;
  pageCount: number;
}
