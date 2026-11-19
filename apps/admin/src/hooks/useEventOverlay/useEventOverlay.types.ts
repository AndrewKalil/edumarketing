import type { CalendarEvent, EventDisplayStatus } from "~services";

export interface EventEntry {
  event: CalendarEvent;
  status: EventDisplayStatus;
  // Whether the event is over, in the school time zone (hidden and archived events can be past too).
  isPast: boolean;
  // Some field of this row differs from the live site (small "Changed" tag in the list).
  hasPendingChanges: boolean;
  // The row exists only in my draft.
  isNew: boolean;
}

export interface UseEventOverlayResult {
  entries: EventEntry[];
  isLoading: boolean;
  timezone: string;
  now: Date;
}

export interface ToEventDisplayStatusOptions {
  event: CalendarEvent;
  isNew: boolean;
  isPast: boolean;
}
