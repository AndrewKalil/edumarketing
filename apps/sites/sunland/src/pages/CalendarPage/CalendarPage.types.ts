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
  isCurrent: boolean;
  // The month is before today's month.
  hasPassed: boolean;
  events: CalendarEvent[];
}

export interface CalendarView {
  terms: Term[];
  months: CalendarMonth[];
  hasEvents: boolean;
  holidays: SchoolEvent[];
}

export interface MonthWindowOptions {
  range: { from: string; to: string };
  // "2026-12"
  todayKey: string;
}
