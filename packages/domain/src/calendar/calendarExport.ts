import { calendarDateToString, getSchoolToday, toSchoolDateString } from "../dates/dates";
import { DAYS_PER_WEEK, MONTH_NAMES_LONG, SCHOOL_YEAR_START_MONTH } from "../dates/dates.constants";
import { getWeekdayIndex, parseCalendarDate } from "../dates/dates.utils";
import { isEventPast } from "./calendar";
import { EVENT_MONTH_KEY_LENGTH } from "./calendar.constants";
import { FALLBACK_YEAR_END_SUFFIX, FALLBACK_YEAR_START_SUFFIX } from "./calendarExport.constants";
import { getEntryComparator, fromEpochDay, getDaySpan, getDayTitleKey, toEpochDay, toEventEntry, toTermEntries } from "./calendarExport.utils";
import type { EventTimeFields } from "./calendar.types";
import type {
  BuildCalendarEntriesOptions,
  BuildMonthGridsOptions,
  CalendarEntry,
  CalendarYearContext,
  MonthDay,
  MonthGrid,
  YearRange,
} from "./calendarExport.types";

// The current school year; August to July while the school has none.
export const getYearRange = (context: CalendarYearContext): YearRange => {
  const { yearStartsOn, yearEndsOn, now, timezone } = context;
  if (yearStartsOn && yearEndsOn) return { from: yearStartsOn, to: yearEndsOn };
  const today = getSchoolToday(now, timezone);
  const startYear = today.month >= SCHOOL_YEAR_START_MONTH ? today.year : today.year - 1;
  return { from: `${startYear}${FALLBACK_YEAR_START_SUFFIX}`, to: `${startYear + 1}${FALLBACK_YEAR_END_SUFFIX}` };
};

// Everything still to come, plus what has already happened this school year.
export const isEventInCalendar = (event: EventTimeFields, context: CalendarYearContext): boolean => {
  if (!isEventPast(event, context)) return true;
  const { from, to } = getYearRange(context);
  const day = toSchoolDateString(event.startsAt, context.timezone);
  return day >= from && day <= to;
};

export const buildCalendarEntries = (options: BuildCalendarEntriesOptions): CalendarEntry[] => {
  const { terms, events, context } = options;
  const { timezone } = context;
  const eventEntries = events
    .filter((event) => isEventInCalendar(event, context))
    .map((event) => toEventEntry(event, timezone));
  // A school may also have posted "Term two begins" as an event; its own entry wins over the generated one.
  const posted = new Set(eventEntries.map((entry) => getDayTitleKey(entry, timezone)));
  const termEntries = terms.flatMap(toTermEntries).filter((entry) => !posted.has(getDayTitleKey(entry, timezone)));
  return [...eventEntries, ...termEntries].sort(getEntryComparator(timezone));
};

const buildMonthGrid = (key: string, entriesByDay: Map<string, CalendarEntry[]>): MonthGrid => {
  const first = parseCalendarDate(`${key}-01`);
  const nextMonth = first.month === 12 ? { year: first.year + 1, month: 1, day: 1 } : { ...first, month: first.month + 1 };
  const length = toEpochDay(calendarDateToString(nextMonth)) - toEpochDay(calendarDateToString(first));
  const blank = (): MonthDay => ({ date: null, entries: [] });
  const days: MonthDay[] = Array.from({ length: getWeekdayIndex(first) }, blank);
  for (let day = 1; day <= length; day += 1) {
    const date = calendarDateToString({ ...first, day });
    days.push({ date, entries: entriesByDay.get(date) ?? [] });
  }
  while (days.length % DAYS_PER_WEEK !== 0) days.push(blank());
  const weeks: MonthDay[][] = [];
  for (let start = 0; start < days.length; start += DAYS_PER_WEEK) weeks.push(days.slice(start, start + DAYS_PER_WEEK));
  return { key, label: `${MONTH_NAMES_LONG[first.month - 1]} ${first.year}`, weeks };
};

// Every month of the school year, stretched to reach any entry outside it. An entry sits on each day it covers.
export const buildMonthGrids = (options: BuildMonthGridsOptions): MonthGrid[] => {
  const { entries, range, timezone } = options;
  const entriesByDay = new Map<string, CalendarEntry[]>();
  let { from, to } = range;
  entries.forEach((entry) => {
    const { firstDay, lastDay } = getDaySpan(entry, timezone);
    if (firstDay < from) from = firstDay;
    if (lastDay > to) to = lastDay;
    for (let day = toEpochDay(firstDay); day <= toEpochDay(lastDay); day += 1) {
      const date = fromEpochDay(day);
      entriesByDay.set(date, [...(entriesByDay.get(date) ?? []), entry]);
    }
  });
  const keys: string[] = [];
  for (let day = toEpochDay(from); day <= toEpochDay(to); day += 1) {
    const key = fromEpochDay(day).slice(0, EVENT_MONTH_KEY_LENGTH);
    if (keys[keys.length - 1] !== key) keys.push(key);
  }
  return keys.map((key) => buildMonthGrid(key, entriesByDay));
};
