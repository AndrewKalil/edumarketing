import { formatDateRange, formatShortDate, isSameSchoolDay } from "@edumarketing/domain";

import type { SchoolEvent } from "~services";

import type { EventLabels } from "./EventCard.types";

// The date stands alone in the first column; the times follow the title.
export const getEventLabels = (event: SchoolEvent, timezone: string): EventLabels => {
  const { startsAt, endsAt, isAllDay } = event;
  const range = formatDateRange({ startsAt, endsAt, isAllDay }, timezone);
  const isOneDay = !endsAt || isSameSchoolDay({ first: startsAt, second: endsAt }, timezone);
  if (!isOneDay) return { date: range, time: "" };
  const date = formatShortDate(startsAt, timezone);
  return { date, time: range.slice(date.length).replace(/^, /, "") };
};
