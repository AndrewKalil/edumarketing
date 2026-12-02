import { formatShortDate, getSchoolToday, toCalendarDate, zonedDateToUtc } from "@edumarketing/domain";

import { LUNCH_COPY } from "~constants/copy/resources";
import { LunchWeekLabel } from "~services";
import { getWeekdayOf } from "~utils";
import type { CurrentLunchWeek } from "~services";

import type { LunchContext } from "./LunchMenu.types";

// "Next week's menu · Week of Mon 23 Nov"
export const getLunchHeading = (lunchWeek: CurrentLunchWeek, timezone: string): string => {
  const { label, week } = lunchWeek;
  const monday = zonedDateToUtc(toCalendarDate(week.weekStart), timezone);
  return `${LUNCH_COPY.weekTitles[label]} · ${LUNCH_COPY.weekOf} ${formatShortDate(monday, timezone)}`;
};

// The weekday to highlight (1 = Monday), or null unless this is the running week.
export const getTodayWeekday = (label: LunchWeekLabel, context: LunchContext): number | null =>
  label === LunchWeekLabel.Current ? getWeekdayOf(getSchoolToday(context.now, context.timezone)) : null;
