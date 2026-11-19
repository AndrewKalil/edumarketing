import { formatTime } from "@edumarketing/domain";

import { EVENTS_PAGE_COPY } from "../EventsPage.constants";
import type { GetEventTimeLabelOptions } from "./EventRow.types";

// "All day", "3:00 pm" or "3:00 pm to 4:30 pm", in the school's time.
export const getEventTimeLabel = (options: GetEventTimeLabelOptions): string => {
  const { startsAt, endsAt, isAllDay, timezone } = options;
  if (isAllDay) return EVENTS_PAGE_COPY.allDay;
  const start = formatTime(startsAt, timezone);
  return endsAt === null ? start : `${start} to ${formatTime(endsAt, timezone)}`;
};
