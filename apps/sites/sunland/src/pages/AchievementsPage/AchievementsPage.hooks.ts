import { useCallback, useMemo, useState } from "react";

import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { ACHIEVEMENTS_QUERY_KEY, AchievementFilter } from "./AchievementsPage.constants";
import { getAchievementsPageData, getAchievementsView } from "./AchievementsPage.utils";

export const loadAchievementsPage = createPageLoader(getAchievementsPageData);

export const useAchievementsPage = () => {
  const data = usePageData({ queryKey: ACHIEVEMENTS_QUERY_KEY, queryFn: getAchievementsPageData });
  // The built page is always unfiltered; choosing a chip filters in the browser, no reload.
  const [filter, setFilter] = useState(AchievementFilter.All);
  const view = useMemo(() => getAchievementsView(data, filter), [data, filter]);

  const onFilterHandler = useCallback((nextFilter: AchievementFilter) => setFilter(nextFilter), []);

  return { ...view, filter, onFilterHandler };
};
