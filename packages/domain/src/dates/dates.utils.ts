import {
  CALENDAR_DATE_PATTERN,
  DAYS_PER_WEEK,
  MILLISECONDS_PER_DAY,
  MILLISECONDS_PER_SECOND,
  NAME_LOCALE,
  NOON_HOUR,
} from "./dates.constants";
import { InvalidCalendarDateError } from "./dates.types";
import type { CalendarDate, LocalDateTimeParts } from "./dates.types";

const formatterCache = new Map<string, Intl.DateTimeFormat>();

const getFormatter = (timezone: string): Intl.DateTimeFormat => {
  const cached = formatterCache.get(timezone);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat(NAME_LOCALE, {
    timeZone: timezone,
    hourCycle: "h23",
    weekday: "short",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  });
  formatterCache.set(timezone, formatter);
  return formatter;
};

export const toDate = (value: string | Date): Date => (value instanceof Date ? value : new Date(value));

export const getLocalParts = (instant: Date, timezone: string): LocalDateTimeParts => {
  const lookup: Record<string, string> = {};
  getFormatter(timezone)
    .formatToParts(instant)
    .forEach((part) => {
      lookup[part.type] = part.value;
    });
  const hour = Number(lookup.hour);
  return {
    year: Number(lookup.year),
    month: Number(lookup.month),
    day: Number(lookup.day),
    hour,
    minute: Number(lookup.minute),
    second: Number(lookup.second),
    weekday: lookup.weekday,
    dayPeriod: hour >= NOON_HOUR ? "pm" : "am",
  };
};

// Offset (local minus UTC) in milliseconds at a given instant.
export const getTimezoneOffsetMs = (instant: Date, timezone: string): number => {
  const parts = getLocalParts(instant, timezone);
  const localAsUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  const truncated = Math.floor(instant.getTime() / MILLISECONDS_PER_SECOND) * MILLISECONDS_PER_SECOND;
  return localAsUtc - truncated;
};

export const calendarDateToEpochDay = (date: CalendarDate): number =>
  Math.floor(Date.UTC(date.year, date.month - 1, date.day) / MILLISECONDS_PER_DAY);

export const epochDayToCalendarDate = (epochDay: number): CalendarDate => {
  const utc = new Date(epochDay * MILLISECONDS_PER_DAY);
  return { year: utc.getUTCFullYear(), month: utc.getUTCMonth() + 1, day: utc.getUTCDate() };
};

// 0 = Sunday ... 6 = Saturday
export const getWeekdayIndex = (date: CalendarDate): number =>
  (((calendarDateToEpochDay(date) + 4) % DAYS_PER_WEEK) + DAYS_PER_WEEK) % DAYS_PER_WEEK;

export const parseCalendarDate = (isoDate: string): CalendarDate => {
  const match = CALENDAR_DATE_PATTERN.exec(isoDate);
  if (!match) throw new InvalidCalendarDateError(isoDate);
  const date = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
  const roundTrip = epochDayToCalendarDate(calendarDateToEpochDay(date));
  if (roundTrip.year !== date.year || roundTrip.month !== date.month || roundTrip.day !== date.day) {
    throw new InvalidCalendarDateError(isoDate);
  }
  return date;
};
