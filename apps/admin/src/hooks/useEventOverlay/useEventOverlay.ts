import { useMemo, useState } from "react";
import { isEventPast, sortEvents } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { EVENTS_QUERY_KEYS, EVENTS_TABLE, getEvents } from "~services";
import type { CalendarEvent } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { normalizeEvent, toEventDisplayStatus } from "./useEventOverlay.utils";
import type { EventEntry, UseEventOverlayResult } from "./useEventOverlay.types";

// Live events plus my draft: what the list and edit screens show. Soonest first.
export const useEventOverlay = (): UseEventOverlayResult => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const timezone = school?.timezone ?? "UTC";
  const [now] = useState(() => new Date());

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey: EVENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getEvents(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<CalendarEvent>({ liveRows, tableName: EVENTS_TABLE, keyField: "id" });

  const entries = useMemo<EventEntry[]>(
    () =>
      overlayRows
        .map((overlayRow) => {
          const { row, hasPendingChanges, isNew } = overlayRow;
          const event = normalizeEvent(row);
          const isPast = isEventPast(event, { now, timezone });
          return { event, status: toEventDisplayStatus({ event, isNew, isPast }), isPast, hasPendingChanges, isNew };
        })
        .sort((first, second) => sortEvents(first.event, second.event)),
    [overlayRows, now, timezone],
  );

  return { entries, isLoading, timezone, now };
};
