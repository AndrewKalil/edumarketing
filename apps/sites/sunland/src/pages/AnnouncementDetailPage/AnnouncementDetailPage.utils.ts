import { getPlainTextExcerpt, isAnnouncementVisible } from "@edumarketing/domain";
import type { VisibilityContext } from "@edumarketing/domain";

import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { getImageUrl } from "~services";
import { formatLongDateWithYear } from "~utils";
import type { Announcement, School } from "~services";
import type { SocialPreview } from "~types";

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

// What Facebook shows for a shared post. The crest stands in for a post with no photo.
export const getAnnouncementSocialPreview = (data: unknown, school: School): SocialPreview | undefined => {
  const announcement = (data as { data: Announcement | null } | null | undefined)?.data;
  const title = getAnnouncementTitle(data);
  if (!announcement || !title) return undefined;
  const { bodyMd, subtitle, imagePath } = announcement;
  const path = imagePath ?? school.crestPath;
  return {
    title,
    description: getPlainTextExcerpt(bodyMd ?? "") || subtitle || school.name,
    imageUrl: path ? getImageUrl(path) : null,
  };
};
