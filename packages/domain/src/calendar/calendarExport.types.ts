import type { EventCategory } from "../enums";

export enum CalendarEntryKind {
  Event = "event",
  Holiday = "holiday",
  TermStart = "termStart",
  TermEnd = "termEnd",
}

export interface CalendarEntry {
  // "event-<id>", "term-<id>-start", "term-<id>-end"
  uid: string;
  kind: CalendarEntryKind;
  title: string;
  // An ISO instant, or YYYY-MM-DD when all day.
  startsAt: string;
  // Same shape as startsAt; the last day, inclusive.
  endsAt: string | null;
  isAllDay: boolean;
  place: string | null;
  description: string | null;
}

export interface CalendarExportTerm {
  id: string;
  name: string;
  // YYYY-MM-DD; both null while the dates are to be confirmed.
  startsOn: string | null;
  endsOn: string | null;
  midtermNote: string | null;
}

export interface CalendarExportEvent {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string | null;
  isAllDay: boolean;
  place: string | null;
  category: EventCategory;
  descriptionMd: string | null;
}

export interface CalendarYearContext {
  now: Date;
  timezone: string;
  // YYYY-MM-DD, both empty while there is no current school year.
  yearStartsOn: string | null;
  yearEndsOn: string | null;
}

export interface YearRange {
  from: string;
  to: string;
}

export interface BuildCalendarEntriesOptions {
  terms: CalendarExportTerm[];
  events: CalendarExportEvent[];
  context: CalendarYearContext;
}

export interface TermDayOptions {
  uid: string;
  kind: CalendarEntryKind;
  title: string;
  day: string;
  description: string | null;
}

export interface DaySpan {
  firstDay: string;
  lastDay: string;
}

export interface BuildMonthGridsOptions {
  entries: CalendarEntry[];
  range: YearRange;
  timezone: string;
}

export interface MonthDay {
  // YYYY-MM-DD; null outside the month.
  date: string | null;
  entries: CalendarEntry[];
}

export interface MonthGrid {
  // "2026-11"
  key: string;
  // "November 2026"
  label: string;
  // Sunday first.
  weeks: MonthDay[][];
}
