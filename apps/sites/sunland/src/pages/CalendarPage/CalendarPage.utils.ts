import {
  DocumentType,
  EventCategory,
  getSchoolToday,
  groupEventsByMonth,
  isEventPast,
  sortEvents,
  toSchoolDateString,
} from "@edumarketing/domain";

import { getCurrentYearTerms, getDocuments, getEvents } from "~services";
import { findCurrentDocument } from "~utils";

import { YEAR_END_SUFFIX, YEAR_START_MONTH, YEAR_START_SUFFIX } from "./CalendarPage.constants";
import type { CalendarContext, CalendarData, CalendarMonth, CalendarView, YearRange } from "./CalendarPage.types";

export const getCalendarData = async (): Promise<CalendarData> => {
  const [terms, events, documents] = await Promise.all([getCurrentYearTerms(), getEvents(), getDocuments()]);
  return { terms, events, documents };
};

export const getYearRange = (context: CalendarContext): YearRange => {
  const { yearStartsOn, yearEndsOn, now, timezone } = context;
  if (yearStartsOn && yearEndsOn) return { from: yearStartsOn, to: yearEndsOn };
  const today = getSchoolToday(now, timezone);
  const startYear = today.month >= YEAR_START_MONTH ? today.year : today.year - 1;
  return { from: `${startYear}${YEAR_START_SUFFIX}`, to: `${startYear + 1}${YEAR_END_SUFFIX}` };
};

// "November 2026" without the year: the page is already named after the school year.
const toMonthName = (label: string): string => label.split(" ")[0];

// Everything still to come, plus what has already happened this school year.
export const getCalendarView = (data: CalendarData | undefined, context: CalendarContext): CalendarView => {
  const { timezone } = context;
  const { from, to } = getYearRange(context);
  const events = (data?.events ?? [])
    .map((event) => ({ ...event, hasPassed: isEventPast(event, context) }))
    .filter((event) => {
      const day = toSchoolDateString(event.startsAt, timezone);
      return !event.hasPassed || (day >= from && day <= to);
    })
    .sort(sortEvents);

  const ordinary = events.filter((event) => event.category !== EventCategory.Holiday);
  const months: CalendarMonth[] = groupEventsByMonth(ordinary, timezone).map((group) => ({
    key: group.key,
    label: toMonthName(group.label),
    hasPassed: group.events.every((event) => event.hasPassed),
    events: group.events,
  }));

  return {
    terms: data?.terms ?? [],
    months,
    hasUpcoming: ordinary.some((event) => !event.hasPassed),
    holidays: events.filter((event) => {
      const day = toSchoolDateString(event.startsAt, timezone);
      return event.category === EventCategory.Holiday && day >= from && day <= to;
    }),
    calendarDocument: findCurrentDocument(data?.documents ?? [], DocumentType.Calendar),
  };
};
