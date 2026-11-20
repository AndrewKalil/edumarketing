import { LUNCH_WEEK_SUMMARY_COPY, LUNCH_WEEK_SUMMARY_LOCALE } from "./LunchWeekSummaryBar.constants";
import type { FormatLunchWeekSummaryOptions } from "./LunchWeekSummaryBar.types";

// "Fri" for a YYYY-MM-DD date.
const formatWeekday = (isoDate: string): string =>
  new Intl.DateTimeFormat(LUNCH_WEEK_SUMMARY_LOCALE, { weekday: "short", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );

// "4 of 5 days have a menu · 11 items"
export const formatLunchWeekSummary = (options: FormatLunchWeekSummaryOptions): string => {
  const { summary, daysPerWeek } = options;
  const { menuDays, itemCount } = summary;
  return `${menuDays} of ${daysPerWeek} days have a menu · ${itemCount} ${itemCount === 1 ? "item" : "items"}`;
};

// "Fri to be confirmed", or null when every day is set.
export const formatUnconfirmedDays = (unconfirmedDates: string[]): string | null =>
  unconfirmedDates.length === 0
    ? null
    : `${unconfirmedDates.map(formatWeekday).join(", ")} ${LUNCH_WEEK_SUMMARY_COPY.toBeConfirmed}`;
