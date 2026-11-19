import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { useAnnouncementOverlay } from "~hooks";
import { AnnouncementDisplayStatus } from "~services";
import { getVisibilitySentence } from "~utils";

export const useAnnouncementEditPage = () => {
  const { announcementId = "" } = useParams();
  const { entries, isLoading, timezone } = useAnnouncementOverlay();
  const entry = entries.find((candidate) => candidate.announcement.id === announcementId) ?? null;

  const otherSlugs = useMemo(
    () => entries.filter((other) => other.announcement.id !== announcementId).map((other) => other.announcement.slug),
    [entries, announcementId],
  );
  const hasOtherLivePinned = entries.some(
    (other) =>
      other.announcement.id !== announcementId &&
      other.announcement.isPinned &&
      other.status === AnnouncementDisplayStatus.Live,
  );
  const visibilitySentence =
    entry === null
      ? ""
      : getVisibilitySentence({
          status: entry.status,
          publishAt: entry.announcement.publishAt,
          expiresAt: entry.announcement.expiresAt,
          timezone,
        });

  return { entry, isLoading, otherSlugs, hasOtherLivePinned, visibilitySentence };
};
