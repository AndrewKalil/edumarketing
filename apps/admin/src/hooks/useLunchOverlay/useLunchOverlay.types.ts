import type { DraftOverlayRow, LunchDay, LunchItem, LunchWeek } from "@edumarketing/domain";

export interface LunchDayView {
  day: LunchDay;
  // Sorted by sortOrder.
  items: LunchItem[];
}

export interface LunchWeekView {
  week: LunchWeek;
  // The week exists only in my draft.
  isNew: boolean;
  // Monday to Friday, sorted by weekday.
  days: LunchDayView[];
}

export interface UseLunchOverlayResult {
  // Every known week (published and in my draft), oldest first.
  weeks: LunchWeekView[];
  isLoading: boolean;
}

export interface ToLunchWeekViewsOptions {
  weekRows: DraftOverlayRow<LunchWeek>[];
  dayRows: DraftOverlayRow<LunchDay>[];
  itemRows: DraftOverlayRow<LunchItem>[];
}
