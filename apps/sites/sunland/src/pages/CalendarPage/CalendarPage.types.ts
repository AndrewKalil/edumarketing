import type { SchoolEvent, Term } from "~services";

export interface CalendarData {
  terms: Term[];
  events: SchoolEvent[];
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
}
