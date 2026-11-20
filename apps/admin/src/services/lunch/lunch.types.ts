export interface CopyLunchWeekOptions {
  sourceWeekId: string;
  // YYYY-MM-DD, a Monday.
  targetMonday: string;
}

export interface RepeatLunchWeekOptions {
  sourceWeekId: string;
  // YYYY-MM-DD, any day of the last week to fill.
  until: string;
}

export interface RepeatLunchWeekResult {
  // Mondays (YYYY-MM-DD) that got a copy of the menu.
  created: string[];
  // Mondays that already had a menu and were left alone.
  skipped: string[];
}
