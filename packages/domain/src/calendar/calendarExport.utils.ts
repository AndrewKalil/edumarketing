import { hasPlaceholderText } from "../athletics/athletics.utils";
import { calendarDateToString, toSchoolDateString } from "../dates/dates";
import { calendarDateToEpochDay, epochDayToCalendarDate, parseCalendarDate } from "../dates/dates.utils";
import { EventCategory } from "../enums";
import { toPlainText } from "../text/text";
import {
  MIDTERM_NOTE_PREFIX,
  TERM_END_TITLE_SUFFIX,
  TERM_START_TITLE_SUFFIX,
  TERM_WORD,
  TERM_WORD_PATTERN,
} from "./calendarExport.constants";
import { CalendarEntryKind } from "./calendarExport.types";
import type {
  CalendarEntry,
  CalendarExportEvent,
  CalendarExportTerm,
  DaySpan,
  TermDayOptions,
} from "./calendarExport.types";

// Text the school has not confirmed yet never leaves the website.
const toConfirmedText = (text: string | null): string | null => {
  if (!text || hasPlaceholderText(text)) return null;
  return toPlainText(text) || null;
};

export const toEventEntry = (event: CalendarExportEvent, timezone: string): CalendarEntry => {
  const { id, title, startsAt, endsAt, isAllDay, place, category, descriptionMd } = event;
  const toValue = (value: string): string => (isAllDay ? toSchoolDateString(value, timezone) : value);
  return {
    uid: `event-${id}`,
    kind: category === EventCategory.Holiday ? CalendarEntryKind.Holiday : CalendarEntryKind.Event,
    title,
    startsAt: toValue(startsAt),
    endsAt: endsAt ? toValue(endsAt) : null,
    isAllDay,
    place: toConfirmedText(place),
    description: toConfirmedText(descriptionMd),
  };
};

const toTermDay = (options: TermDayOptions): CalendarEntry => {
  const { day, ...entry } = options;
  return { ...entry, startsAt: day, endsAt: null, isAllDay: true, place: null };
};

export const toTermName = (name: string): string => (TERM_WORD_PATTERN.test(name) ? name : `${TERM_WORD} ${name}`);

export const toTermEntries = (term: CalendarExportTerm): CalendarEntry[] => {
  const { id, startsOn, endsOn, midtermNote } = term;
  const name = toTermName(term.name);
  if (!startsOn || !endsOn) return [];
  const midterm = toConfirmedText(midtermNote);
  return [
    toTermDay({
      uid: `term-${id}-start`,
      kind: CalendarEntryKind.TermStart,
      title: `${name} ${TERM_START_TITLE_SUFFIX}`,
      day: startsOn,
      description: midterm && `${MIDTERM_NOTE_PREFIX} ${midterm}`,
    }),
    toTermDay({
      uid: `term-${id}-end`,
      kind: CalendarEntryKind.TermEnd,
      title: `${name} ${TERM_END_TITLE_SUFFIX}`,
      day: endsOn,
      description: null,
    }),
  ];
};

// The school-local first and last day an entry covers.
export const getDaySpan = (entry: CalendarEntry, timezone: string): DaySpan => {
  const toDay = (value: string): string => (entry.isAllDay ? value : toSchoolDateString(value, timezone));
  const firstDay = toDay(entry.startsAt);
  return { firstDay, lastDay: entry.endsAt ? toDay(entry.endsAt) : firstDay };
};

// By day; within a day the all-day entries lead, then by clock time.
export const getEntryComparator =
  (timezone: string) =>
  (first: CalendarEntry, second: CalendarEntry): number => {
    const byDay = getDaySpan(first, timezone).firstDay.localeCompare(getDaySpan(second, timezone).firstDay);
    if (byDay !== 0) return byDay;
    if (first.isAllDay !== second.isAllDay) return first.isAllDay ? -1 : 1;
    if (first.isAllDay) return first.title.localeCompare(second.title);
    return new Date(first.startsAt).getTime() - new Date(second.startsAt).getTime();
  };

export const getDayTitleKey = (entry: CalendarEntry, timezone: string): string =>
  `${getDaySpan(entry, timezone).firstDay} ${entry.title.trim().toLowerCase()}`;

export const toEpochDay = (isoDate: string): number => calendarDateToEpochDay(parseCalendarDate(isoDate));

export const fromEpochDay = (epochDay: number): string => calendarDateToString(epochDayToCalendarDate(epochDay));
