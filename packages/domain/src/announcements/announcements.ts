import { isAnnouncementVisible, sortAnnouncements } from "../visibility";
import { ANNOUNCEMENT_HERO_LIMIT } from "./announcements.constants";
import { AnnouncementPostKind } from "./announcements.types";
import { hasText } from "./announcements.utils";
import type { VisibilityContext } from "../visibility";
import type { AnnouncementPostFields, HeroAnnouncementFields } from "./announcements.types";

// Mirrors the database check: a post needs a headline, a body or a photo.
export const isAnnouncementPostValid = (fields: AnnouncementPostFields, hasImage: boolean): boolean =>
  hasText(fields.title) || hasText(fields.bodyMd) || hasImage;

export const getAnnouncementPostKind = (fields: AnnouncementPostFields, hasImage: boolean): AnnouncementPostKind => {
  const hasAnyText = hasText(fields.title) || hasText(fields.bodyMd);
  if (hasAnyText && hasImage) return AnnouncementPostKind.TextAndPhoto;
  if (hasImage) return AnnouncementPostKind.PhotoOnly;
  return AnnouncementPostKind.TextOnly;
};

export const getHeroAnnouncements = <T extends HeroAnnouncementFields>(
  posts: T[],
  context: VisibilityContext,
): T[] =>
  posts
    .filter((post) => isAnnouncementVisible(post, context))
    .sort(sortAnnouncements)
    .slice(0, ANNOUNCEMENT_HERO_LIMIT);
