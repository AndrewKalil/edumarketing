import type { CalendarEntryKind } from "@edumarketing/domain";

export interface YearEntry {
  uid: string;
  kind: CalendarEntryKind;
  text: string;
}

export interface YearDay {
  // YYYY-MM-DD; null outside the month.
  date: string | null;
  dayNumber: string;
  // "Mon", for the phone list.
  weekdayLabel: string;
  isPast: boolean;
  isToday: boolean;
  isHoliday: boolean;
  entries: YearEntry[];
}

export interface YearMonth {
  // "2026-12"
  key: string;
  // "December 2026"
  label: string;
  // "Dec"
  shortLabel: string;
  isCurrent: boolean;
  notes: string[];
  weeks: YearDay[][];
}
