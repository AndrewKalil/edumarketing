import { isAnnouncementVisible } from "@edumarketing/domain";
import type { VisibilityContext } from "@edumarketing/domain";

import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { formatLongDateWithYear } from "~utils";
import type { Announcement } from "~services";

import { AnnouncementState } from "./AnnouncementDetailPage.constants";
import type { AnnouncementStateInput } from "./AnnouncementDetailPage.types";

// A built page can outlive its announcement, so visibility is checked again.
export const getAnnouncementState = (input: AnnouncementStateInput, context: VisibilityContext): AnnouncementState => {
  const { announcement, isError } = input;
  if (announcement === undefined) return isError ? AnnouncementState.Error : AnnouncementState.Loading;
  if (announcement === null || !isAnnouncementVisible(announcement, context)) return AnnouncementState.NotFound;
  return AnnouncementState.Found;
};

// The headline, or "Announcement from <date>" for a post with none. The tab title has no school
// context, so the date is read in UTC.
export const getAnnouncementTitle = (data: unknown): string | undefined => {
  const announcement = (data as { data: Announcement | null } | null | undefined)?.data;
  if (!announcement) return undefined;
  return announcement.title ?? `${ANNOUNCEMENTS_COPY.untitledPrefix} ${formatLongDateWithYear(announcement.publishAt, "UTC")}`;
};
