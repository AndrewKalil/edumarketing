import { useMemo } from "react";

import { useAnnouncementOverlay } from "../useAnnouncementOverlay";
import type { DocumentUsageItem } from "./useDocumentUsage.types";

// Announcements that attach this document (live plus my draft), archived ones left out.
export const useDocumentUsage = (documentId: string): DocumentUsageItem[] => {
  const { entries } = useAnnouncementOverlay();

  return useMemo(
    () =>
      entries
        .filter((entry) => entry.announcement.documentId === documentId && entry.announcement.archivedAt === null)
        .map((entry) => ({ announcementId: entry.announcement.id, title: entry.announcement.title })),
    [entries, documentId],
  );
};
