import type { SchoolDocument, SchoolEvent, Term } from "~services";

export interface CalendarData {
  terms: Term[];
  events: SchoolEvent[];
  documents: SchoolDocument[];
}

export interface CalendarContext {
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

export interface CalendarEvent extends SchoolEvent {
  hasPassed: boolean;
}

export interface CalendarMonth {
  key: string;
  label: string;
  hasPassed: boolean;
  events: CalendarEvent[];
}

export interface CalendarView {
  terms: Term[];
  months: CalendarMonth[];
  hasUpcoming: boolean;
  holidays: SchoolEvent[];
  calendarDocument: SchoolDocument | null;
}
