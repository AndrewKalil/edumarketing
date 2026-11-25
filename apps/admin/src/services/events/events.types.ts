import type { EventCategory } from "@edumarketing/domain";

export interface CalendarEvent {
  id: string;
  schoolId: string;
  title: string;
  startsAt: string;
  endsAt: string | null;
  isAllDay: boolean;
  place: string | null;
  category: EventCategory;
  descriptionMd: string | null;
  imageMediaId: string | null;
  linkLabel: string | null;
  linkUrl: string | null;
  documentMediaId: string | null;
  // The team an athletics event is about, if any.
  teamId: string | null;
  isHidden: boolean;
  sortOrder: number;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
