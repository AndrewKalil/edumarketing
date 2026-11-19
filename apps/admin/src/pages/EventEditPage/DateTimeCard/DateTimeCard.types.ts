import type { CalendarEvent } from "~services";

export interface DateTimeCardProps {
  event: CalendarEvent;
  // The event exists only in my draft: a start in the past is worth a warning.
  isNew: boolean;
  timezone: string;
  now: Date;
}

export interface GetAllDayChangesOptions {
  event: CalendarEvent;
  isAllDay: boolean;
  timezone: string;
}
