import { WEEKDAY_NAMES_SHORT, formatShortDate, toCalendarDate, toSchoolDateString } from "@edumarketing/domain";

import { getEventLabels } from "~components";
import { getWeekdayOf } from "~utils";
import type { SchoolEvent } from "~services";

import { MONTH_KEY_LENGTH } from "./EventRow.constants";
import type { EventRowLabels } from "./EventRow.types";

// "Thu 12": the month is the heading above.
const toDayLabel = (isoDate: string): string => {
  const date = toCalendarDate(isoDate);
  return `${WEEKDAY_NAMES_SHORT[getWeekdayOf(date)]} ${date.day}`;
};

// A range that crosses into another month names both months.
export const getEventRowLabels = (event: SchoolEvent, timezone: string): EventRowLabels => {
  const { startsAt, endsAt } = event;
  const first = toSchoolDateString(startsAt, timezone);
  const last = endsAt ? toSchoolDateString(endsAt, timezone) : first;
  if (first === last) return { dateTime: first, date: toDayLabel(first), time: getEventLabels(event, timezone).time };
  const isSameMonth = first.slice(0, MONTH_KEY_LENGTH) === last.slice(0, MONTH_KEY_LENGTH);
  const date = isSameMonth
    ? `${toDayLabel(first)} to ${toDayLabel(last)}`
    : `${formatShortDate(startsAt, timezone)} to ${formatShortDate(endsAt ?? startsAt, timezone)}`;
  return { dateTime: first, date, time: "" };
};
