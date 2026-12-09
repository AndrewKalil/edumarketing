import { ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS, AnnouncementStatus } from "@edumarketing/domain";

import { AnnouncementDisplayStatus } from "~services";
import type { Announcement } from "~services";

import type { WelcomeAnnouncementRef } from "../useSetWelcome";
import type { AnnouncementEntry } from "./useAnnouncementOverlay.types";

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export const getDefaultExpiry = (publishAt: string): string =>
  new Date(new Date(publishAt).getTime() + ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS * MILLISECONDS_PER_DAY).toISOString();

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
// An empty expiry shows the default (publish date + 30 days), which the database applies on publish.
export const normalizeAnnouncement = (row: Partial<Announcement> & Pick<Announcement, "id">): Announcement => {
  const publishAt = row.publishAt ?? new Date().toISOString();
  return {
    id: row.id,
    schoolId: row.schoolId ?? "",
    slug: row.slug ?? "",
    title: row.title ?? "",
    subtitle: row.subtitle ?? "",
    bodyMd: row.bodyMd ?? "",
    publishAt,
    expiresAt: row.expiresAt ?? getDefaultExpiry(publishAt),
    isPinned: row.isPinned ?? false,
    isWelcome: row.isWelcome ?? false,
    imageMediaId: row.imageMediaId ?? null,
    linkUrl: row.linkUrl ?? null,
    documentId: row.documentId ?? null,
    sortOrder: row.sortOrder ?? 0,
    archivedAt: row.archivedAt ?? null,
    createdAt: row.createdAt ?? publishAt,
    updatedAt: row.updatedAt ?? publishAt,
    updatedBy: row.updatedBy ?? null,
  };
};

export const toDisplayStatus = (status: AnnouncementStatus, isNew: boolean): AnnouncementDisplayStatus => {
  if (isNew) return AnnouncementDisplayStatus.Draft;
  switch (status) {
    case AnnouncementStatus.Archived:
      return AnnouncementDisplayStatus.Archived;
    case AnnouncementStatus.Scheduled:
      return AnnouncementDisplayStatus.Scheduled;
    case AnnouncementStatus.Expired:
      return AnnouncementDisplayStatus.Expired;
    case AnnouncementStatus.Live:
      return AnnouncementDisplayStatus.Live;
    default: {
      const exhaustive: never = status;
      throw new Error(`Unhandled status: ${String(exhaustive)}`);
    }
  }
};

// The database moves a defaulted expiry along when "show from" moves (never a hand-set one). Mirror that in the
// overlay so the form shows the date the site will use: the live expiry was the default, nobody edited it in my
// draft, and the show-from date did change.
export const followDefaultExpiry = (options: { announcement: Announcement; live: Announcement | undefined }): Announcement => {
  const { announcement, live } = options;
  if (live === undefined || live.expiresAt === null) return announcement;
  // Compare instants, not strings: the database writes "+00:00", JavaScript writes "Z".
  const wasDefaulted = new Date(live.expiresAt).getTime() === new Date(getDefaultExpiry(live.publishAt)).getTime();
  const isExpiryUntouched = announcement.expiresAt === live.expiresAt;
  const isPublishMoved = announcement.publishAt !== live.publishAt;
  if (!wasDefaulted || !isExpiryUntouched || !isPublishMoved) return announcement;
  return { ...announcement, expiresAt: getDefaultExpiry(announcement.publishAt) };
};

// The live-or-draft announcement that is the home welcome now (archived ones do not count).
export const findWelcomeRef = (entries: AnnouncementEntry[]): WelcomeAnnouncementRef | null => {
  const entry = entries.find((candidate) => candidate.announcement.isWelcome && candidate.announcement.archivedAt === null);
  return entry === undefined ? null : { id: entry.announcement.id, title: entry.announcement.title };
};
