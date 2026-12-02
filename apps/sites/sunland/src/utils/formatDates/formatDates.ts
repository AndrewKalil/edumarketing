import {
  MONTH_NAMES_LONG,
  WEEKDAY_NAMES_SHORT,
  formatLongDate,
  formatShortDate,
  getZonedDateTimeParts,
  toCalendarDate,
} from "@edumarketing/domain";
import type { CalendarDate } from "@edumarketing/domain";

export const getWeekdayOf = (date: CalendarDate): number => new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();

// "Tue 17 Nov 2026"
export const formatShortDateWithYear = (value: string, timezone: string): string =>
  `${formatShortDate(value, timezone)} ${getZonedDateTimeParts(value, timezone).year}`;

// "Tuesday 17 November 2026"
export const formatLongDateWithYear = (value: string, timezone: string): string =>
  `${formatLongDate(value, timezone)} ${getZonedDateTimeParts(value, timezone).year}`;

// "Mon 31 August 2026", from a date with no time (YYYY-MM-DD).
export const formatCalendarDay = (isoDate: string): string => {
  const date = toCalendarDate(isoDate);
  return `${WEEKDAY_NAMES_SHORT[getWeekdayOf(date)]} ${date.day} ${MONTH_NAMES_LONG[date.month - 1]} ${date.year}`;
};
