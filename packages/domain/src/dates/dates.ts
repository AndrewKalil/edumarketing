import {
  DAYS_PER_WEEK,
  MILLISECONDS_PER_DAY,
  MILLISECONDS_PER_HOUR,
  MILLISECONDS_PER_MINUTE,
  MONDAY_INDEX,
  MONTH_NAMES_LONG,
  MONTH_NAMES_SHORT,
  RELATIVE_JUST_NOW_LABEL,
  SCHOOL_YEAR_LABEL_SEPARATOR,
  SCHOOL_YEAR_START_MONTH,
  WEEKDAY_NAMES_LONG,
  WEEKDAY_NAMES_SHORT,
  YEAR_SUFFIX_DIVISOR,
  YEAR_SUFFIX_LENGTH,
} from "./dates.constants";
import {
  calendarDateToEpochDay,
  epochDayToCalendarDate,
  getLocalParts,
  getTimezoneOffsetMs,
  getWeekdayIndex,
  parseCalendarDate,
  toDate,
} from "./dates.utils";
import type { CalendarDate, DateRangeInput, FormatRelativeOptions, ZonedDateTimeInput } from "./dates.types";

const toLocalCalendarDate = (value: string | Date, timezone: string): CalendarDate => {
  const { year, month, day } = getLocalParts(toDate(value), timezone);
  return { year, month, day };
};

const formatDateWithNames = (
  date: CalendarDate,
  names: { weekdays: string[]; months: string[] },
): string => `${names.weekdays[getWeekdayIndex(date)]} ${date.day} ${names.months[date.month - 1]}`;

export const toCalendarDate = (isoDate: string): CalendarDate => parseCalendarDate(isoDate);

export const calendarDateToString = (date: CalendarDate): string =>
  `${String(date.year).padStart(4, "0")}-${String(date.month).padStart(2, "0")}-${String(date.day).padStart(2, "0")}`;

export const toSchoolDateString = (value: string | Date, timezone: string): string =>
  calendarDateToString(toLocalCalendarDate(value, timezone));

export const getSchoolToday = (now: Date, timezone: string): CalendarDate => toLocalCalendarDate(now, timezone);

export const isSameSchoolDay = (dates: { first: string | Date; second: string | Date }, timezone: string): boolean =>
  toSchoolDateString(dates.first, timezone) === toSchoolDateString(dates.second, timezone);

export const formatLongDate = (value: string | Date, timezone: string): string =>
  formatDateWithNames(toLocalCalendarDate(value, timezone), { weekdays: WEEKDAY_NAMES_LONG, months: MONTH_NAMES_LONG });

export const formatShortDate = (value: string | Date, timezone: string): string =>
  formatDateWithNames(toLocalCalendarDate(value, timezone), {
    weekdays: WEEKDAY_NAMES_SHORT,
    months: MONTH_NAMES_SHORT,
  });

// "3:00 pm"; the leading zero and the period case are ours, not the runtime's.
export const formatTime = (value: string | Date, timezone: string): string => {
  const { hour, minute, dayPeriod } = getLocalParts(toDate(value), timezone);
  const twelveHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelveHour}:${String(minute).padStart(2, "0")} ${dayPeriod}`;
};

const splitPeriod = (time: string): { clock: string; period: string } => {
  const [clock, period] = time.split(" ");
  return { clock, period };
};

export const formatDateRange = (range: DateRangeInput, timezone: string): string => {
  const { startsAt, endsAt, isAllDay } = range;
  const startDate = formatShortDate(startsAt, timezone);
  const hasEnd = endsAt !== undefined && endsAt !== null;
  const isSameDay = hasEnd && toSchoolDateString(startsAt, timezone) === toSchoolDateString(endsAt, timezone);

  if (isAllDay) return hasEnd && !isSameDay ? `${startDate} to ${formatShortDate(endsAt, timezone)}` : startDate;
  if (!hasEnd) return `${startDate}, ${formatTime(startsAt, timezone)}`;
  if (!isSameDay) {
    return `${startDate}, ${formatTime(startsAt, timezone)} to ${formatShortDate(endsAt, timezone)}, ${formatTime(endsAt, timezone)}`;
  }

  const start = splitPeriod(formatTime(startsAt, timezone));
  const end = splitPeriod(formatTime(endsAt, timezone));
  const startLabel = start.period === end.period ? start.clock : `${start.clock} ${start.period}`;
  return `${startDate}, ${startLabel} to ${end.clock} ${end.period}`;
};

const pluralize = (count: number, unit: string): string => `${count} ${unit}${count === 1 ? "" : "s"} ago`;

// Admin "Updated ..." text: "just now", "2 hours ago", then "Tue 17 Nov".
export const formatRelative = (value: string | Date, options: FormatRelativeOptions): string => {
  const { now, timezone } = options;
  const elapsed = now.getTime() - toDate(value).getTime();
  if (elapsed < MILLISECONDS_PER_MINUTE) return RELATIVE_JUST_NOW_LABEL;
  if (elapsed < MILLISECONDS_PER_HOUR) return pluralize(Math.floor(elapsed / MILLISECONDS_PER_MINUTE), "minute");
  if (elapsed < MILLISECONDS_PER_DAY) return pluralize(Math.floor(elapsed / MILLISECONDS_PER_HOUR), "hour");
  return formatShortDate(value, timezone);
};

export const getMondayOfWeek = (date: CalendarDate): CalendarDate => {
  const daysSinceMonday = (getWeekdayIndex(date) - MONDAY_INDEX + DAYS_PER_WEEK) % DAYS_PER_WEEK;
  return epochDayToCalendarDate(calendarDateToEpochDay(date) - daysSinceMonday);
};

// A wall-clock date and time in a zone, as a UTC instant. Two passes cross DST changes.
export const zonedDateTimeToUtc = (local: ZonedDateTimeInput, timezone: string): Date => {
  const { year, month, day, hour, minute } = local;
  const guess = Date.UTC(year, month - 1, day, hour, minute);
  const firstPass = guess - getTimezoneOffsetMs(new Date(guess), timezone);
  return new Date(guess - getTimezoneOffsetMs(new Date(firstPass), timezone));
};

// Midnight at the start of a local calendar date, as a UTC instant.
export const zonedDateToUtc = (date: CalendarDate, timezone: string): Date =>
  zonedDateTimeToUtc({ ...date, hour: 0, minute: 0 }, timezone);

// The wall-clock date and time an instant has in a zone.
export const getZonedDateTimeParts = (value: string | Date, timezone: string): ZonedDateTimeInput => {
  const { year, month, day, hour, minute } = getLocalParts(toDate(value), timezone);
  return { year, month, day, hour, minute };
};

const formatYearSuffix = (year: number): string =>
  String(year % YEAR_SUFFIX_DIVISOR).padStart(YEAR_SUFFIX_LENGTH, "0");

// August to July, mirrors SQL school_year_label_for().
export const getSchoolYearLabelFor = (date: CalendarDate): string => {
  const startYear = date.month >= SCHOOL_YEAR_START_MONTH ? date.year : date.year - 1;
  return `${startYear}${SCHOOL_YEAR_LABEL_SEPARATOR}${formatYearSuffix(startYear + 1)}`;
};
