import { useMemo, useState } from "react";
import { getAnnouncementStatus, sortAnnouncements } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { ANNOUNCEMENTS_QUERY_KEYS, ANNOUNCEMENTS_TABLE, getAnnouncements } from "~services";
import type { Announcement } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { followDefaultExpiry, normalizeAnnouncement, toDisplayStatus } from "./useAnnouncementOverlay.utils";
import type { AnnouncementEntry, UseAnnouncementOverlayResult } from "./useAnnouncementOverlay.types";

// Live announcements plus my draft: what the list and edit screens show. Sorted pinned first, then newest.
export const useAnnouncementOverlay = (): UseAnnouncementOverlayResult => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const [now] = useState(() => new Date());

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey: ANNOUNCEMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getAnnouncements(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<Announcement>({ liveRows, tableName: ANNOUNCEMENTS_TABLE, keyField: "id" });

  const liveById = useMemo(() => new Map(liveRows.map((live) => [live.id, live])), [liveRows]);

  const entries = useMemo<AnnouncementEntry[]>(
    () =>
      overlayRows
        .map((overlayRow) => {
          const { row, hasPendingChanges, isNew } = overlayRow;
          const announcement = followDefaultExpiry({
            announcement: normalizeAnnouncement(row),
            live: liveById.get(row.id),
          });
          return {
            announcement,
            status: toDisplayStatus(getAnnouncementStatus(announcement, { now }), isNew),
            hasPendingChanges,
            isNew,
          };
        })
        .sort((first, second) => sortAnnouncements(first.announcement, second.announcement)),
    [overlayRows, liveById, now],
  );

  return { entries, isLoading, timezone: school?.timezone ?? "UTC", now };
};
