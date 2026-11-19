import type { CalendarEvent } from "~services";

export interface EventActionsProps {
  event: CalendarEvent;
  // The row exists only in my draft.
  isNew: boolean;
}
