import { useMemo } from "react";

import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { COURSES_QUERY_KEY } from "./CoursesPage.constants";
import { getCoursesPageData, getCoursesView } from "./CoursesPage.utils";

export const loadCoursesPage = createPageLoader(getCoursesPageData);

export const useCoursesPage = () => {
  const data = usePageData({ queryKey: COURSES_QUERY_KEY, queryFn: getCoursesPageData });
  return useMemo(() => getCoursesView(data), [data]);
};
