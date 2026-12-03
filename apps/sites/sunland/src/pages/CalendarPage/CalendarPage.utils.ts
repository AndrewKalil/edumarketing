import { EventCategory, getYearRange, groupEventsByMonth, isEventInCalendar, isEventPast, sortEvents, toSchoolDateString } from "@edumarketing/domain";
import type { CalendarYearContext } from "@edumarketing/domain";

import { getCurrentYearTerms, getEvents } from "~services";

import type { CalendarData, CalendarMonth, CalendarView } from "./CalendarPage.types";

export const getCalendarData = async (): Promise<CalendarData> => {
  const [terms, events] = await Promise.all([getCurrentYearTerms(), getEvents()]);
  return { terms, events };
};

// "November 2026" without the year: the page is already named after the school year.
const toMonthName = (label: string): string => label.split(" ")[0];

// Everything still to come, plus what has already happened this school year.
export const getCalendarView = (data: CalendarData | undefined, context: CalendarYearContext): CalendarView => {
  const { timezone } = context;
  const { from, to } = getYearRange(context);
  const events = (data?.events ?? [])
    .filter((event) => isEventInCalendar(event, context))
    .map((event) => ({ ...event, hasPassed: isEventPast(event, context) }))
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
  };
};
