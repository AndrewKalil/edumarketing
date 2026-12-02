import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useAtSchoolMidnight, usePageData } from "~hooks";
import { useSchool } from "~providers";
import { createPageLoader } from "~utils";

import { RESOURCES_QUERY_KEY } from "./ResourcesPage.constants";
import { getResourcesPageData, getResourcesView } from "./ResourcesPage.utils";

export const loadResourcesPage = createPageLoader(getResourcesPageData);

export const useResourcesPage = () => {
  const { timezone } = useSchool();
  const queryClient = useQueryClient();
  // "This week" changes at midnight, so a page left open asks again.
  const onMidnightHandler = useCallback(
    () => void queryClient.invalidateQueries({ queryKey: RESOURCES_QUERY_KEY }),
    [queryClient],
  );
  useAtSchoolMidnight({ timezone, onMidnight: onMidnightHandler });
  const data = usePageData({ queryKey: RESOURCES_QUERY_KEY, queryFn: getResourcesPageData });
  return { ...getResourcesView(data), lunchWeek: data?.lunchWeek ?? null };
};
