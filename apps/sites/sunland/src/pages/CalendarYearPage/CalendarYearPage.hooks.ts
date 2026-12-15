import { useNow, usePageData } from "~hooks";
import { useSchool } from "~providers";

import { CALENDAR_QUERY_KEY, getCalendarData } from "../CalendarPage";
import { getYearView } from "./CalendarYearPage.utils";

// Shares the calendar page's data and its loader, so both pages use one cache.
export const useCalendarYearPage = () => {
  const { timezone, schoolYearStartsOn, schoolYearEndsOn } = useSchool();
  const now = useNow();
  const data = usePageData({ queryKey: CALENDAR_QUERY_KEY, queryFn: getCalendarData });
  return getYearView(data, { now, timezone, yearStartsOn: schoolYearStartsOn, yearEndsOn: schoolYearEndsOn });
};
