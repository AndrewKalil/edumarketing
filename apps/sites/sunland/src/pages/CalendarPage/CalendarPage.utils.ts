import {
  EVENT_MONTH_KEY_LENGTH,
  EventCategory,
  MONTH_NAMES_LONG,
  formatTime,
  getDaySpan,
  getYearRange,
  isEventInCalendar,
  isEventPast,
  sortEvents,
  toSchoolDateString,
  toTermName,
} from "@edumarketing/domain";
import type { CalendarEntry, CalendarYearContext } from "@edumarketing/domain";

import { PDF_COPY } from "~constants/copy/calendar";
import { getCurrentYearTerms, getEvents } from "~services";
import type { Term } from "~services";

import { MONTH_WINDOW_SIZE } from "./CalendarPage.constants";
import type { CalendarData, CalendarEvent, CalendarMonth, CalendarView, MonthWindowOptions } from "./CalendarPage.types";

export const getCalendarData = async (): Promise<CalendarData> => {
  const [terms, events] = await Promise.all([getCurrentYearTerms(), getEvents()]);
  return { terms, events };
};

// "3:00 pm Sports day" on the first day; the title alone for all-day entries and later days.
export const getEntryText = (entry: CalendarEntry, options: { date: string; timezone: string }): string => {
  const { date, timezone } = options;
  if (entry.isAllDay || getDaySpan(entry, timezone).firstDay !== date) return entry.title;
  return `${formatTime(entry.startsAt, timezone)} ${entry.title}`;
};

// The mid-term break is free text on a term, so it is noted on every month that term touches.
export const getMonthNotes = (terms: Term[], key: string): string[] =>
  terms
    .filter((term) => {
      const { startsOn, endsOn, midtermNote } = term;
      if (!startsOn || !endsOn || !midtermNote || midtermNote.includes("[")) return false;
      return startsOn.slice(0, key.length) <= key && endsOn.slice(0, key.length) >= key;
    })
    .map((term) => `${toTermName(term.name)} ${PDF_COPY.midterm} ${term.midtermNote}`);

// Every month key ("2026-08") from the first month of the range to the last.
const getYearMonthKeys = (range: { from: string; to: string }): string[] => {
  const keys: string[] = [];
  const last = range.to.slice(0, EVENT_MONTH_KEY_LENGTH);
  let [year, month] = range.from.split("-").map(Number);
  let key = range.from.slice(0, EVENT_MONTH_KEY_LENGTH);
  while (key <= last) {
    keys.push(key);
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
    key = `${year}-${String(month).padStart(2, "0")}`;
  }
  return keys;
};

// The keys ("2026-12") of the months to show, taken from the school year only.
export const getMonthWindow = (options: MonthWindowOptions): string[] => {
  const { range, todayKey } = options;
  const keys = getYearMonthKeys(range);
  if (keys.length <= MONTH_WINDOW_SIZE) return keys;
  const lastStart = keys.length - MONTH_WINDOW_SIZE;
  if (todayKey < keys[0]) return keys.slice(0, MONTH_WINDOW_SIZE);
  if (todayKey > keys[keys.length - 1]) return keys.slice(lastStart);
  const start = Math.min(Math.max(keys.indexOf(todayKey) - 1, 0), lastStart);
  return keys.slice(start, start + MONTH_WINDOW_SIZE);
};

// The three months around today, plus what has already happened this school year.
export const getCalendarView = (data: CalendarData | undefined, context: CalendarYearContext): CalendarView => {
  const { timezone, now } = context;
  const range = getYearRange(context);
  const { from, to } = range;
  const events = (data?.events ?? [])
    .filter((event) => isEventInCalendar(event, context))
    .map((event) => ({ ...event, hasPassed: isEventPast(event, context) }))
    .sort(sortEvents);

  const ordinary = events.filter((event) => event.category !== EventCategory.Holiday);
  const todayKey = toSchoolDateString(now, timezone).slice(0, EVENT_MONTH_KEY_LENGTH);
  const eventsByMonth = new Map<string, CalendarEvent[]>();
  ordinary.forEach((event) => {
    const key = toSchoolDateString(event.startsAt, timezone).slice(0, EVENT_MONTH_KEY_LENGTH);
    eventsByMonth.set(key, [...(eventsByMonth.get(key) ?? []), event]);
  });

  const months: CalendarMonth[] = getMonthWindow({ range, todayKey }).map((key) => ({
    key,
    label: MONTH_NAMES_LONG[Number(key.slice(5)) - 1],
    isCurrent: key === todayKey,
    hasPassed: key < todayKey,
    events: eventsByMonth.get(key) ?? [],
  }));

  return {
    terms: data?.terms ?? [],
    months,
    hasEvents: ordinary.some((event) => {
      const day = toSchoolDateString(event.startsAt, timezone);
      return day >= from && day <= to;
    }),
    holidays: events.filter((event) => {
      const day = toSchoolDateString(event.startsAt, timezone);
      return event.category === EventCategory.Holiday && day >= from && day <= to;
    }),
  };
};
