import { EventCategory } from "@edumarketing/domain";

import { EventDisplayStatus } from "~services";
import type { CalendarEvent } from "~services";

import type { ToEventDisplayStatusOptions } from "./useEventOverlay.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizeEvent = (row: Partial<CalendarEvent> & Pick<CalendarEvent, "id">): CalendarEvent => {
  const startsAt = row.startsAt ?? new Date().toISOString();
  return {
    id: row.id,
    schoolId: row.schoolId ?? "",
    title: row.title ?? "",
    startsAt,
    endsAt: row.endsAt ?? null,
    isAllDay: row.isAllDay ?? false,
    place: row.place ?? null,
    category: row.category ?? EventCategory.School,
    descriptionMd: row.descriptionMd ?? null,
    imageMediaId: row.imageMediaId ?? null,
    linkLabel: row.linkLabel ?? null,
    linkUrl: row.linkUrl ?? null,
    documentMediaId: row.documentMediaId ?? null,
    teamId: row.teamId ?? null,
    isHidden: row.isHidden ?? false,
    sortOrder: row.sortOrder ?? 0,
    archivedAt: row.archivedAt ?? null,
    createdAt: row.createdAt ?? startsAt,
    updatedAt: row.updatedAt ?? startsAt,
  };
};

export const toEventDisplayStatus = (options: ToEventDisplayStatusOptions): EventDisplayStatus => {
  const { event, isNew, isPast } = options;
  if (event.archivedAt !== null) return EventDisplayStatus.Archived;
  if (isNew) return EventDisplayStatus.Draft;
  if (event.isHidden) return EventDisplayStatus.Hidden;
  return isPast ? EventDisplayStatus.Past : EventDisplayStatus.Upcoming;
};
