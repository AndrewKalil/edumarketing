import { useCallback, useMemo, useState } from "react";
import { isAnnouncementPostValid } from "@edumarketing/domain";

import { findWelcomeRef, useAnnouncementOverlay, useAutosaveRow } from "~hooks";
import { ANNOUNCEMENTS_TABLE } from "~services";

import type { AnnouncementComposerProps } from "./AnnouncementComposer.types";

// Finds the post being composed, keeps the link and attachment fields open once used, and drops an empty new post on close.
export const useAnnouncementComposer = (options: AnnouncementComposerProps) => {
  const { announcementId, onClose } = options;
  const { entries, isLoading } = useAnnouncementOverlay();
  const { deleteRow } = useAutosaveRow();
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [isDocumentOpen, setIsDocumentOpen] = useState(false);

  const entry = useMemo(
    () => entries.find((candidate) => candidate.announcement.id === announcementId) ?? null,
    [entries, announcementId],
  );
  const hasOtherLivePinned = useMemo(
    () => entries.some((other) => other.announcement.id !== announcementId && other.announcement.isPinned && !other.isNew),
    [entries, announcementId],
  );

  const currentWelcome = useMemo(() => findWelcomeRef(entries), [entries]);

  const onCloseHandler = useCallback(() => {
    if (entry !== null && entry.isNew) {
      const { title, bodyMd, imageMediaId } = entry.announcement;
      if (!isAnnouncementPostValid({ title, bodyMd }, imageMediaId !== null)) {
        deleteRow({ tableName: ANNOUNCEMENTS_TABLE, rowId: entry.announcement.id });
      }
    }
    setIsLinkOpen(false);
    setIsDocumentOpen(false);
    onClose();
  }, [entry, deleteRow, onClose]);

  const onToggleLinkHandler = useCallback(() => setIsLinkOpen((previous) => !previous), []);
  const onToggleDocumentHandler = useCallback(() => setIsDocumentOpen((previous) => !previous), []);

  return {
    entry,
    isLoading,
    hasOtherLivePinned,
    currentWelcome,
    isLinkOpen: isLinkOpen || (entry?.announcement.linkUrl ?? null) !== null,
    isDocumentOpen: isDocumentOpen || (entry?.announcement.documentId ?? null) !== null,
    onCloseHandler,
    onToggleLinkHandler,
    onToggleDocumentHandler,
  };
};
