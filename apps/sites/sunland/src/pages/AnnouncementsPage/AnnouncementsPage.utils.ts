import type { Announcement } from "~services";

import { ANNOUNCEMENTS_PER_PAGE } from "./AnnouncementsPage.constants";
import type { AnnouncementsSlice } from "./AnnouncementsPage.types";

// A page number outside the list lands on the nearest page.
export const getAnnouncementsSlice = (announcements: Announcement[], requested: string | null): AnnouncementsSlice => {
  const pageCount = Math.max(1, Math.ceil(announcements.length / ANNOUNCEMENTS_PER_PAGE));
  const page = Math.min(Math.max(1, Math.trunc(Number(requested)) || 1), pageCount);
  const start = (page - 1) * ANNOUNCEMENTS_PER_PAGE;
  return { items: announcements.slice(start, start + ANNOUNCEMENTS_PER_PAGE), page, pageCount };
};
