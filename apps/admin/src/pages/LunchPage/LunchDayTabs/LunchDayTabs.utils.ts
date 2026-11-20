import { LUNCH_DAY_TABS_LOCALE } from "./LunchDayTabs.constants";
import type { LunchDayTabLabel } from "./LunchDayTabs.types";

const getFormat = (options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat =>
  new Intl.DateTimeFormat(LUNCH_DAY_TABS_LOCALE, { ...options, timeZone: "UTC" });

// The two lines of a tab for a YYYY-MM-DD date.
export const getLunchDayTabLabel = (isoDate: string): LunchDayTabLabel => {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return {
    weekday: getFormat({ weekday: "short" }).format(date),
    dayOfMonth: getFormat({ day: "numeric" }).format(date),
  };
};
