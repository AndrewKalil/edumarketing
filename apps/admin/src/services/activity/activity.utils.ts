import { toCalendarDate, zonedDateToUtc } from "@edumarketing/domain";

import type { ActivityRangeBounds, GetActivityRangeBoundsOptions } from "./activity.types";

// "From" starts at the school's midnight of that day; "to" is exclusive and starts the day after, so the whole last
// day is included.
export const getActivityRangeBounds = (options: GetActivityRangeBoundsOptions): ActivityRangeBounds => {
  const { filters, timezone } = options;
  const { fromDate, toDate } = filters;
  return {
    from: fromDate ? zonedDateToUtc(toCalendarDate(fromDate), timezone).toISOString() : null,
    to: toDate ? zonedDateToUtc(getNextDay(toCalendarDate(toDate)), timezone).toISOString() : null,
  };
};

const getNextDay = (date: { year: number; month: number; day: number }) => {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + 1));
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1, day: next.getUTCDate() };
};
