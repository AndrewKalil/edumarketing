import { calendarDateToString, getMondayOfWeek, toCalendarDate } from "../dates/dates";
import { DAYS_PER_WEEK } from "../dates/dates.constants";
import { calendarDateToEpochDay, epochDayToCalendarDate } from "../dates/dates.utils";
import { LUNCH_REPEAT_MAX_WEEKS } from "../draft/draft.constants";
import { LunchDayStatus } from "./lunch.constants";
import type { GetRepeatTargetMondaysOptions, LunchDay } from "./lunch.types";

// The calendar date (YYYY-MM-DD) of one weekday of a week: weekday 1 is the Monday itself.
export const getLunchDayDate = (weekStart: string, weekday: number): string =>
  calendarDateToString(epochDayToCalendarDate(calendarDateToEpochDay(toCalendarDate(weekStart)) + weekday - 1));

// No lunch wins over items; a day with neither shows "Menu to be confirmed" on the website.
export const getLunchDayStatus = (day: Pick<LunchDay, "isNoLunch">, itemCount: number): LunchDayStatus => {
  if (day.isNoLunch) return LunchDayStatus.NoLunch;
  return itemCount > 0 ? LunchDayStatus.Served : LunchDayStatus.ToBeConfirmed;
};

// The Mondays a repeat would fill, after the source week up to and including the week of `until`.
// Mirrors repeat_lunch_week_to_draft; throws past LUNCH_REPEAT_MAX_WEEKS like the database does.
export const getRepeatTargetMondays = (options: GetRepeatTargetMondaysOptions): string[] => {
  const { sourceMonday, until } = options;
  const firstEpochDay = calendarDateToEpochDay(toCalendarDate(sourceMonday));
  const lastEpochDay = calendarDateToEpochDay(getMondayOfWeek(toCalendarDate(until)));
  const weekCount = Math.floor((lastEpochDay - firstEpochDay) / DAYS_PER_WEEK);

  if (weekCount > LUNCH_REPEAT_MAX_WEEKS) {
    throw new Error(`You can repeat a menu for at most ${LUNCH_REPEAT_MAX_WEEKS} weeks at a time`);
  }

  return Array.from({ length: Math.max(weekCount, 0) }, (_, index) =>
    calendarDateToString(epochDayToCalendarDate(firstEpochDay + (index + 1) * DAYS_PER_WEEK)),
  );
};
