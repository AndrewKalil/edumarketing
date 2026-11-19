import { AnnouncementStatus } from "./visibility.types";
import type {
  AnnouncementSortFields,
  AnnouncementVisibilityFields,
  VisibilityContext,
} from "./visibility.types";

const toTime = (value: string | Date): number => (value instanceof Date ? value : new Date(value)).getTime();

export const getAnnouncementStatus = (
  announcement: AnnouncementVisibilityFields,
  context: VisibilityContext,
): AnnouncementStatus => {
  const { publishAt, expiresAt, archivedAt } = announcement;
  const nowTime = context.now.getTime();
  if (archivedAt) return AnnouncementStatus.Archived;
  if (toTime(publishAt) > nowTime) return AnnouncementStatus.Scheduled;
  if (expiresAt && toTime(expiresAt) <= nowTime) return AnnouncementStatus.Expired;
  return AnnouncementStatus.Live;
};

export const isAnnouncementVisible = (
  announcement: AnnouncementVisibilityFields,
  context: VisibilityContext,
): boolean => getAnnouncementStatus(announcement, context) === AnnouncementStatus.Live;

// Pinned first, then newest publishAt.
export const sortAnnouncements = (first: AnnouncementSortFields, second: AnnouncementSortFields): number => {
  if (first.isPinned !== second.isPinned) return first.isPinned ? -1 : 1;
  return toTime(second.publishAt) - toTime(first.publishAt);
};
