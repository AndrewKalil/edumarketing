import { isAnnouncementVisible, sortAnnouncements } from "../visibility";
import { ANNOUNCEMENT_HERO_LIMIT } from "./announcements.constants";
import { AnnouncementPostKind } from "./announcements.types";
import { hasText } from "./announcements.utils";
import type { VisibilityContext } from "../visibility";
import type { AnnouncementPostFields, HeroAnnouncementFields, WelcomeAnnouncementFields } from "./announcements.types";

// Mirrors the database check: a post needs a headline, a body or a photo.
export const isAnnouncementPostValid = (fields: AnnouncementPostFields, hasImage: boolean): boolean =>
  hasText(fields.title) || hasText(fields.bodyMd) || hasImage;

export const getAnnouncementPostKind = (fields: AnnouncementPostFields, hasImage: boolean): AnnouncementPostKind => {
  const hasAnyText = hasText(fields.title) || hasText(fields.bodyMd);
  if (hasAnyText && hasImage) return AnnouncementPostKind.TextAndPhoto;
  if (hasImage) return AnnouncementPostKind.PhotoOnly;
  return AnnouncementPostKind.TextOnly;
};

// The home welcome block is not a hero slide: it would show the same post twice.
export const getHeroAnnouncements = <T extends HeroAnnouncementFields>(
  posts: T[],
  context: VisibilityContext,
): T[] =>
  posts
    .filter((post) => !post.isWelcome && isAnnouncementVisible(post, context))
    .sort(sortAnnouncements)
    .slice(0, ANNOUNCEMENT_HERO_LIMIT);

// The live announcement marked as the home welcome, or null. The database allows at most one per school.
export const getWelcomeAnnouncement = <T extends WelcomeAnnouncementFields>(
  posts: T[],
  context: VisibilityContext,
): T | null => posts.find((post) => post.isWelcome && isAnnouncementVisible(post, context)) ?? null;
