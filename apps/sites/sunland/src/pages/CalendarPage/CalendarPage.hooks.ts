import { useNow, usePageData } from "~hooks";
import { useSchool } from "~providers";
import { createPageLoader } from "~utils";

import { CALENDAR_QUERY_KEY } from "./CalendarPage.constants";
import { getCalendarData, getCalendarView } from "./CalendarPage.utils";

export const loadCalendarPage = createPageLoader(getCalendarData);

// "Past" is worked out here, after load, because the built page may be days old.
export const useCalendarPage = () => {
  const { timezone, schoolYearStartsOn, schoolYearEndsOn } = useSchool();
  const now = useNow();
  const data = usePageData({ queryKey: CALENDAR_QUERY_KEY, queryFn: getCalendarData });
  return getCalendarView(data, { now, timezone, yearStartsOn: schoolYearStartsOn, yearEndsOn: schoolYearEndsOn });
};
